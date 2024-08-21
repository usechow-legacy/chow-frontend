"use server";

import { Errors } from "@/lib/enums/errors.enum";
import { logger } from "@/lib/logger";
import { setSession } from "@/lib/session";
import { MutationResponse } from "@/lib/types/mutation-response.type";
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

export async function signup({
  email,
  password,
  firstname,
  lastname,
  code,
}: {
  email: string;
  password: string;
  firstname: string;
  lastname: string;
  code: string;
}): Promise<MutationResponse<"root" | "email" | "password" | "firstname" | "lastname" | "code">> {
  try {
    logger.info({ context: "auth.actions, signup" }, "Signing up action");
    const response = await fetch(getApiUrl("/auth/signup"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password, firstname, lastname, code }),
    });

    const data = await response.json();
    if (response.status !== 204) {
      logger.error(
        { context: "auth.actions, signup", data: { status: response.status, body: data } },
        "Failed to signup"
      );
      return {
        success: false,
        errors: data.errors,
      };
    }

    logger.info({ context: "auth.actions, signup", data: { body: data } }, "User signed up successfully");
    redirect("/auth/login");
  } catch (error) {
    logger.error(
      {
        context: "auth.actions, signup",
        error: getErrorData(error),
      },
      "Failed to signup"
    );
    return {
      success: false,
      errors: [{ field: "root", message: "An error has occurred, try again later." }],
    };
  }
}

export async function logout(): Promise<void> {
  logger.info({ context: "auth.actions, logout" }, "Logging out");
  cookies().delete("session");
  redirect("/auth/login");
}

export async function forgotPassword({ email }: { email: string }): Promise<MutationResponse<"root" | "email">> {
  try {
    const response = await fetch(getApiUrl("/auth/forgot-password"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });

    const data = await response.json();
    if (response.status !== 204) {
      return {
        success: false,
        errors: data.errors,
      };
    }

    redirect("/auth/login");
  } catch (error) {
    return {
      success: false,
      errors: [{ field: "root", message: "An error has occurred, try again later." }],
    };
  }
}

export async function verifyEmail({
  email,
  code,
}: {
  email: string;
  code: string;
}): Promise<MutationResponse<"root" | "email" | "code">> {
  try {
    const response = await fetch(getApiUrl("/auth/verify-email"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, code }),
    });

    const data = await response.json();
    if (response.status !== 200) {
      return {
        success: false,
        errors: data.errors,
      };
    }

    setSession(data.access_token, data.refresh_token);
    redirect("/");
  } catch (error) {
    return {
      success: false,
      errors: [{ field: "root", message: "An error has occurred, try again later." }],
    };
  }
}

export async function sendVerifyEmail({ email }: { email: string }): Promise<MutationResponse<"root" | "email">> {
  try {
    const response = await fetch(getApiUrl("/auth/send-verification-email"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });

    const data = await response.json();
    if (response.status !== 200) {
      return {
        success: false,
        errors: data.errors,
      };
    }

    return { success: true };
  } catch (error) {
    return {
      success: false,
      errors: [{ field: "root", message: "An error has occurred, try again later." }],
    };
  }
}

export async function resetPassword({
  code,
  password,
  passwordConfirmation,
}: {
  code: string;
  password: string;
  passwordConfirmation: string;
}): Promise<MutationResponse<"root" | "code" | "password">> {
  try {
    const response = await fetch(getApiUrl("/auth/reset-password"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ code, password, passwordConfirmation }),
    });

    const data = await response.json();
    if (response.status !== 204) {
      return {
        success: false,
        errors: data.errors,
      };
    }

    redirect("/auth/login");
  } catch (error) {
    return {
      success: false,
      errors: [{ field: "root", message: "An error has occurred, try again later." }],
    };
  }
}
