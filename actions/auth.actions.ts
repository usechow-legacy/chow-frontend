"use server";

import { Errors } from "@/lib/enums/errors.enum";
import { setSession } from "@/lib/session";
import { getApiUrl } from "@/lib/utils";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function login({ email, password }: { email: string; password: string }): Promise<{
  success: boolean;
  message?: Errors;
  data?: { accessToken: string; refreshToken: string };
  errors?: { root: string };
}> {
  console.log(process.env.NODE_ENV, process.env.API_URL, getApiUrl("/auth/login"));
  const response = await fetch(getApiUrl("/auth/login"), {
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
}

export async function logout(): Promise<void> {
  cookies().delete("session");
  redirect("/auth/login");
}
