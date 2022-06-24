import { createCookieSessionStorage, redirect } from "@remix-run/node";
import { isEqual } from "lodash";

type LoginType = {
  email: string;
  password: string;
};

type User = {
  id: number;
  firstname: string;
  lastname: string;
  username: string;
  email: string;
  created_at: string;
  updated_at: string;
  token: string;
};

export const login = async ({
  email,
  password,
}: LoginType): Promise<User | null> => {
  const res = await fetch("http://api.usechow.com/v1/auth/login", {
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
  return user;
};

const sessionSecret = process.env.SESSION_SECRET;
if (!sessionSecret) {
  throw new Error("SESSION_SECRET is not set");
}

const storage = createCookieSessionStorage({
  cookie: {
    name: "_session",
    secure: true,
    secrets: [sessionSecret],
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 1 week
    httpOnly: true,
  },
});

export const createUserSession = async (
  token: string,
  redirectTo: string = "/"
) => {
  const session = await storage.getSession();
  session.set("token", token);

  return redirect(redirectTo, {
    headers: { "Set-Cookie": await storage.commitSession(session) },
  });
};
