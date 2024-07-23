"use server";

import { Errors } from "@/lib/enums/errors.enum";
import { decodeJWT, getSession, isExpired, setSession } from "@/lib/session";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { NextRequest } from "next/server";

export async function login({
  email,
  password,
}: {
  email: string;
  password: string;
}): Promise<{
  success: boolean;
  message?: Errors;
  data?: { accessToken: string; refreshToken: string };
  errors?: { root: string };
}> {
  const response = await fetch("http://localhost:8080/v1/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();

  if (response.status === 401) {
    return {
      success: false,
      message: Errors.WRONG_CREDENTIALS,
      errors: {
        root: "Incorrect email or password.",
      },
    };
  }

  if (!response.ok) {
    return {
      success: false,
      message: Errors.SERVER_ERROR,
      errors: { root: "An error has occured, try again later." },
    };
  }

  try {
    setSession(data.access_token, data.refresh_token);
  } catch (error) {
    return {
      success: false,
      message: Errors.SERVER_ERROR,
      errors: { root: "An error has occured, try again later." },
    };
  }

  redirect("/");

  return { success: true, data };
}

export async function logout(): Promise<void> {
  cookies().delete("session");
  redirect("/");
}
