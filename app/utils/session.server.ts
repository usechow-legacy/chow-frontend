import type { Session } from "@remix-run/node";
import { createCookieSessionStorage, redirect } from "@remix-run/node";
import jwt_decode from "jwt-decode";
import _ from "lodash";
import { buildApiLink, routes } from "~/constants";
import Errors from "~/constants/errors.constants";
import type CustomJwtPayload from "~/interfaces/common/jwtPayload";
import { ServiceResponse } from "~/interfaces/core.type";

type LoginType = {
  email: string;
  password: string;
};

type LoginResponseType = {
  success: boolean;
  error?: string;
  accessToken?: string;
  refreshToken?: string;
};

export type SignupType = {
  code: string;
  firstname: string;
  lastname: string;
  email: string;
  password: string;
};

type ForgotPasswordType = {
  email: string;
};

type ResetPasswordType = {
  password: string;
  passwordConfirmation: string;
  code: string;
};

export type TokenAndPayloadType = {
  tokens: [string, string];
  payload: CustomJwtPayload;
};

export const login = async ({ email, password }: LoginType): Promise<LoginResponseType> => {
  const res = await fetch(buildApiLink("/auth/login"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  if (!_.isEqual(res.status, 200) && !_.isEqual(res.status, 401)) {
    return { success: false, error: "SERVER_ERROR" };
  }

  const body = await res.json();

  if (_.isEqual(res.status, 401)) {
    return { success: false, error: body.message };
  }

  return {
    success: true,
    accessToken: body["access_token"],
    refreshToken: body["refresh_token"],
  };
};

export const signup = async ({
  code,
  firstname,
  lastname,
  email,
  password,
}: SignupType): Promise<ServiceResponse<unknown | never | Record<string, string>>> => {
  const res = await fetch(buildApiLink("/auth/signup"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      code,
      firstname,
      lastname,
      email,
      password,
    }),
  });

  if (_.isEqual(res.status, 409)) {
    const data = await res.json();
    const conflictFields: string[] = data.fields;
    return {
      success: false,
      error: Errors.VALIDATION,
      data: {
        email: "This email address is already in use, please choose another!",
      },
    };
  }

  if (res.status === 404) {
    return {
      success: false,
      error: Errors.NOT_FOUND,
      data: {
        code: "Enter a valid invite ccde associated with your email address.",
      },
    };
  }

  if (!_.isEqual(res.status, 204)) {
    return {
      success: false,
      error: Errors.SERVER_ERROR,
      data: {
        root: "An error occurred while signing up. Please try again later.",
      },
    };
  }

  return { success: true, data: {} };
};

export const forgotPassword: ({ email }: ForgotPasswordType) => Promise<boolean> = async ({ email }) => {
  const response = await fetch(buildApiLink("/auth/forgot-password"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
    }),
  });

  return _.isEqual(response.status, 204);
};

export const resetPassword: ({ password, passwordConfirmation, code }: ResetPasswordType) => Promise<boolean> = async ({
  password,
  passwordConfirmation,
  code,
}) => {
  const response = await fetch(buildApiLink("/auth/reset-password"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      password,
      passwordConfirmation,
      code,
    }),
  });

  return _.isEqual(response.status, 204);
};

const sessionSecret = process.env.SESSION_SECRET;
if (!sessionSecret) {
  throw new Error("SESSION_SECRET is not set");
}

// Creates cookie session storage
const storage = createCookieSessionStorage({
  cookie: {
    name: "_session",
    secure: process.env.NODE_ENV === "production",
    secrets: [sessionSecret],
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30, // 1 day
    httpOnly: true,
  },
});

// Saves jwt token in session storage
export const createUserSession = async (accessToken: string, refreshToken: string, redirectTo: string) => {
  const session = await storage.getSession();
  _setTokens(session, [accessToken, refreshToken]);

  return redirect(redirectTo, {
    headers: { "Set-Cookie": await storage.commitSession(session) },
  });
};

const getUserSession = (request: Request) => {
  return storage.getSession(request.headers.get("Cookie"));
};

/**
 * Returns access and refresh tokens of the current session.
 *
 * @param request Request object
 * @returns Access and refresh tokens
 */
export const getSessionTokens: (Request: Request) => Promise<[string, string] | null> = async (request) => {
  const session = await getUserSession(request);
  const accessToken = session.get("access_token");
  const refreshToken = session.get("refresh_token");

  if (!accessToken || !refreshToken) {
    return null;
  }

  return [accessToken, refreshToken];
};

/**
 * Redirects to home if user is logged.
 *
 * @param request Request object
 */
export const redirectIfLogged = async (request: Request) => {
  const tokens = await getSessionTokens(request);
  if (tokens && tokens[0]) {
    throw redirect(routes.home);
  }
};

/**
 * Returns acccess token and its payload and redirects to login if user is not logged.
 *
 * @param request Request object
 * @param redirectTo Redirect url if user is not logged
 * @returns Access token and its payload
 */
export const getAccessTokenAndPayload = async (
  request: Request,
  redirectTo: string = new URL(request.url).pathname,
) => {
  const tokens = await getSessionTokens(request);
  if (!tokens) {
    return _redirectToLogin(redirectTo);
  }
  const [accessToken] = tokens;

  const payload = _decodeToken(accessToken);
  if (_isExpired(payload.exp ?? 0)) {
    await refreshTokens(request, await getUserSession(request));
  }

  return { accessToken, payload };
};

/**
 * Refreshes tokens and saves them in session storage.
 *
 * @param request Request object
 * @param session Session object
 */
const refreshTokens = async (request: Request, session: Session) => {
  const refreshToken = session.get("refresh_token");
  const refreshTokenPayload = _decodeToken(refreshToken);
  if (_isExpired(refreshTokenPayload.exp ?? 0)) {
    await _unsetTokens(request.url, session);
  }

  const response = await fetch(buildApiLink("/auth/refresh"), {
    method: "POST",
    headers: {
      Authorization: `Bearer ${refreshToken}`,
    },
  });

  if (!_.isEqual(response.status, 200)) {
    return null;
  }

  const tokens = await response.json();
  _setTokens(session, Object.values(tokens));

  throw redirect(request.url, {
    headers: { "Set-Cookie": await storage.commitSession(session) },
  });
};

/**
 * Sets tokens in session storage.
 *
 * @param session Session object
 * @param tokens Access and refresh tokens
 */
const _setTokens = (session: Session, tokens: Array<string>) => {
  session.set("access_token", tokens[0]);
  session.set("refresh_token", tokens[1]);
};

/**
 * Redirects to login page.
 *
 * @param redirectTo Redirect url after login
 */
const _redirectToLogin = (redirectTo: string) => {
  const params = new URLSearchParams([["redirectTo", redirectTo]]);
  throw redirect(`${routes.auth.login}?${params}`);
};

/**
 * Decodes token.
 *
 * @param token Token
 * @returns Token payload
 */
const _decodeToken = (token: string) => {
  return jwt_decode<CustomJwtPayload>(token);
};

/**
 * Checks if the token is expired.
 *
 * @param expirationDate Token expiration date
 * @returns True if not exprired, false otherwise
 */
const _isExpired = (expirationDate: number) => {
  return Date.now() / 1000 > expirationDate;
};

/**
 * Unsets tokens from session storage.
 *
 * @param url Url to redirect to after login
 * @param session Session object
 */
const _unsetTokens = async (url: string, session: Session) => {
  session.unset("access_token");
  session.unset("refresh_token");

  throw redirect(url, {
    headers: { "Set-Cookie": await storage.commitSession(session) },
  });
};

/**
 * Logs out user.
 *
 * @param request Request object
 */
export const logout = async (request: Request) => {
  const session = await getUserSession(request);

  session.unset("access_token");
  session.unset("refresh_token");

  throw redirect(routes.home, {
    headers: { "Set-Cookie": await storage.commitSession(session) },
  });
};
