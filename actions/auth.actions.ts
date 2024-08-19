"use server";

import { Errors } from "@/lib/enums/errors.enum";
import { logger } from "@/lib/logger";
import { setSession } from "@/lib/session";
import { getApiUrl, getErrorData } from "@/lib/utils";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function login({ email, password }: { email: string; password: string }): Promise<{
  success: boolean;
  message?: Errors;
  data?: { accessToken: string; refreshToken: string };
  errors?: { root: string };
}> {
  try {
    logger.info({ context: "auth.actions, login" }, "Logging action");

    const response = await fetch(getApiUrl("/auth/login"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (response.status === 401) {
      logger.info(
        { context: "auth.actions, login", data: { status: response.status, body: data } },
        "Invalid credentials"
      );
      return {
        success: false,
        message: Errors.WRONG_CREDENTIALS,
        errors: {
          root: "Incorrect email or password.",
        },
      };
    }

    if (!response.ok) {
      logger.error(
        { context: "auth.actions, login", data: { status: response.status, body: data } },
        "Failed to login"
      );
      return {
        success: false,
        message: Errors.SERVER_ERROR,
        errors: { root: "An error has occured, try again later." },
      };
    }

    setSession(data.access_token, data.refresh_token);
  } catch (error) {
    console.log(typeof error);
    logger.error(
      {
        context: "auth.actions, login",
        error: getErrorData(error),
      },
      "Failed to login"
    );
    return {
      success: false,
      message: Errors.SERVER_ERROR,
      errors: { root: "An error has occured, try again later." },
    };
  }

  redirect("/");
}

export async function logout(): Promise<void> {
  logger.info({ context: "auth.actions, logout" }, "Logging out");
  cookies().delete("session");
  redirect("/auth/login");
}
