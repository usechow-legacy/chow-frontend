import type { Session } from "@remix-run/node";
import { createCookieSessionStorage, redirect } from "@remix-run/node";
import jwt_decode from "jwt-decode";
import { isEqual } from "lodash";
import { buildApiLink, routes } from "~/constants";
import type { SignupResponse } from "~/interfaces/auth/signupResponse";
import type CustomJwtPayload from "~/interfaces/common/jwtPayload";

type LoginType = {
  email: string;
  password: string;
};

type LoginResponseType = {
  accessToken: string;
  refreshToken: string;
};

type SignupType = {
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

export const login = async ({
  email,
  password,
}: LoginType): Promise<LoginResponseType | null> => {
  const res = await fetch(buildApiLink("/auth/login"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  if (isEqual(res.status, 401)) {
    return null;
  }

  const responseData = await res.json();

  return {
    accessToken: responseData["access_token"],
    refreshToken: responseData["refresh_token"],
  };
};

export const signup = async ({
  firstname,
  lastname,
  email,
  password,
}: SignupType): Promise<SignupResponse> => {
  const res = await fetch(buildApiLink("/auth/signup"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      firstname,
      lastname,
      username: email,
      email,
      password,
    }),
  });

  const data = await res.json();

  if (isEqual(res.status, 500)) {
    return {
      success: false,
      formError: "Si è verificato un errore, riprova più tardi.",
    };
  }

  if (isEqual(res.status, 409)) {
    const conflictFields: string[] = data.fields;
    return {
      success: false,
      fieldErrors: {
        email: conflictFields.includes("email")
          ? "Questo indirizzo email è già in uso, scegliere un altro!"
          : undefined,
        username: conflictFields.includes("username")
          ? "Questo nome utente è già in uso, scegline un altro!"
          : undefined,
      },
    };
  }

  return { success: true, user: data };
};

export const forgotPassword: ({
  email,
}: ForgotPasswordType) => Promise<boolean> = async ({ email }) => {
  const response = await fetch(buildApiLink("/auth/forgot-password"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
    }),
  });

  return isEqual(response.status, 204);
};

export const resetPassword: ({
  password,
  passwordConfirmation,
  code,
}: ResetPasswordType) => Promise<boolean> = async ({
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

  return isEqual(response.status, 204);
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
export const createUserSession = async (
  accessToken: string,
  refreshToken: string,
  redirectTo: string
) => {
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
export const getSessionTokens: (
  Request: Request
) => Promise<[string, string] | null> = async (request) => {
  const session = await getUserSession(request);
  const accessToken = session.get("access_token");
  const refreshToken = session.get("refresh_token");

  if (!accessToken || !refreshToken) {
    return null;
  }

  return [accessToken, refreshToken];
};

/**
 * Returns session tokens and if doesn't exists redirects to the redirectTo page.
 *
 * @param request Request object
 * @param redirectTo The url to redirect if token doesn't exist
 * @returns User tokens
 */
export const requireUserToken = async (
  request: Request,
  redirectTo: string = new URL(request.url).pathname
) => {
  const tokens = await getSessionTokens(request);

  if (!tokens) {
    const params = new URLSearchParams([["redirectTo", redirectTo]]);
    throw redirect(`${routes.auth.login}?${params}`);
  }

  return [...tokens];
};

/**
 * Returns session tokens and access token payload.
 *
 * @param request Request object
 * @returns Session tokens and access token payload
 */
export const requireUserTokenAndPayload: (
  request: Request
) => Promise<TokenAndPayloadType> = async (request: Request) => {
  const tokens: Array<string> = await requireUserToken(request);
  const payload = jwt_decode<CustomJwtPayload>(tokens[0]);

  return { tokens: [tokens[0], tokens[1]], payload };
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
  redirectTo: string = new URL(request.url).pathname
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

  const response = await fetch(buildApiLink(`/auth/refresh`), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${refreshToken}`,
    },
  });

  if (!isEqual(response.status, 200)) {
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
