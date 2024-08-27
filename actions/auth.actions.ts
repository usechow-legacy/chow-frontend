"use server";

import { Errors } from "@/lib/enums/errors.enum";
import { logger } from "@/lib/logger";
import { actionClient, ActionError } from "@/lib/safe-action";
import { setSession } from "@/lib/session";
import { MutationResponse } from "@/lib/types/mutation-response.type";
import { getApiUrl, getErrorData } from "@/lib/utils";
import {
  forgotPasswordSchema,
  loginSchema,
  resetPasswordSchema,
  sendVerificationEmailSchema,
  verifyEmailSchema,
} from "@/schemas/auth.schemas";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";

export const login = actionClient
  .metadata({ actionName: "login", message: "Logging in" })
  .schema(loginSchema)
  .action(async ({ parsedInput }) => {
    const response = await fetch(getApiUrl("/auth/login"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email: parsedInput.email, password: parsedInput.password }),
    });

    const body = await response.json();

    if (response.status === 401) {
      return {
        success: false,
        message: body.message,
      };
    }

    if (!response.ok) {
      throw new ActionError("Failed to login", { status: response.status, body });
    }

    setSession(body.access_token, body.refresh_token);

    return {
      success: true,
      message: "Logged in successfully",
    };
  });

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

export const verifyEmail = actionClient
  .metadata({ actionName: "verifyEmail", message: "Verifying email" })
  .schema(verifyEmailSchema)
  .action(async ({ parsedInput: { email, code } }) => {
    const response = await fetch(getApiUrl("/auth/verify-email"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, code }),
    });
    const body = await response.json();

    if (!response.ok) {
      throw new ActionError("Failed to verify email", { status: response.status, body });
    }

    setSession(body.access_token, body.refresh_token);
  });

export const sendVerificationEmail = actionClient
  .metadata({ actionName: "sendVerificationEmail", message: "Sending verification email" })
  .schema(sendVerificationEmailSchema)
  .action(async ({ parsedInput: { email } }) => {
    const response = await fetch(getApiUrl("/auth/send-verify-email"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });

    if (!response.ok) {
      const body = await response.json();
      throw new ActionError("Failed to send verification email", { status: response.status, body });
    }
  });

export const forgotPassword = actionClient
  .metadata({ actionName: "forgotPassword", message: "Forgot Password" })
  .schema(forgotPasswordSchema)
  .action(async ({ parsedInput: { email } }) => {
    const response = await fetch(getApiUrl("/auth/forgot-password"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });

    if (response.status !== 204) {
      const body = await response.json();
      throw new ActionError("Failed to send password reset email.", { status: response.status, body });
    }
  });

export const resetPassword = actionClient
  .metadata({ actionName: "resetPassword", message: "Reset Password" })
  .schema(resetPasswordSchema)
  .bindArgsSchemas<[code: z.ZodString]>([z.string()])
  .action(async ({ parsedInput: { password, passwordConfirmation }, bindArgsParsedInputs: [code] }) => {
    const response = await fetch(getApiUrl("/auth/reset-password"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ code, password, passwordConfirmation }),
    });

    if (response.status !== 204) {
      const body = await response.json();
      throw new ActionError("Failed to send password reset email.", { status: response.status, body });
    }
  });
