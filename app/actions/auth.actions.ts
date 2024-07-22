"use server";

import { Errors } from "@/lib/enums/errors.enum";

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

  return { success: true, data };
}
