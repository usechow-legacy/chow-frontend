import { createCookieSessionStorage, redirect } from "@remix-run/node";
import jwt_decode from "jwt-decode";
import { isEqual } from "lodash";
import { buildApiLink, routes } from "~/constants";
import type { SignupResponse } from "~/interfaces/auth/signupResponse";
import type { User } from "~/interfaces/common";
import type CustomJwtPayload from "~/interfaces/common/jwtPayload";

type LoginType = {
  email: string;
  password: string;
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
  token: string;
  payload: CustomJwtPayload;
};

export const login = async ({
  email,
  password,
}: LoginType): Promise<User | null> => {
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

  const user = await res.json();
  console.log({ user });
  return user;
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
    maxAge: 60 * 60 * 24, // 1 day
    httpOnly: true,
  },
});

// Saves jwt token in session storage
export const createUserSession = async (token: string, redirectTo: string) => {
  const session = await storage.getSession();
  session.set("token", token);

  return redirect(redirectTo, {
    headers: { "Set-Cookie": await storage.commitSession(session) },
  });
};

const getUserSession = (request: Request) => {
  return storage.getSession(request.headers.get("Cookie"));
};

export const getUserToken = async (request: Request) => {
  const session = await getUserSession(request);
  const token = session.get("token");

  if (!isEqual(typeof token, "string")) {
    return null;
  }

  return token;
};

export const requireUserToken = async (
  request: Request,
  redirectTo: string = new URL(request.url).pathname
) => {
  const token = await getUserToken(request);
  if (!token) {
    const params = new URLSearchParams([["redirectTo", redirectTo]]);
    throw redirect(`${routes.auth.login}?${params}`);
  }

  return token;
};

export const requireUserTokenAndPayload: (
  request: Request
) => Promise<TokenAndPayloadType> = async (request: Request) => {
  const token: string = await requireUserToken(request);
  const payload = jwt_decode<CustomJwtPayload>(token);

  return { token, payload };
};

export const redirectIfLogged = async (request: Request) => {
  const token = await getUserToken(request);
  if (token) {
    throw redirect(routes.home);
  }
};
