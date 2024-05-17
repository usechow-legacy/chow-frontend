import _ from "lodash";
import { buildApiLink } from "~/constants";
import Errors from "~/constants/errors.constants";
import { ServiceResponse } from "~/interfaces/core.type";

type VerifyAccountInput = {
  code: string;
  email: string;
};

type VerifyAccountOutput = {
  success: boolean;
  formError?: string;
  accessToken?: string;
  refreshToken?: string;
};

const verifyAccount = async ({
  code,
  email,
}: VerifyAccountInput): Promise<ServiceResponse<never | Record<string, string>>> => {
  const res = await fetch(buildApiLink("/auth/verify-email"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      code,
      email,
    }),
  });

  if (res.status !== 200) {
    return {
      success: false,
      error: Errors.CLIENT_ERROR,
      data: {
        root: "Something went wrong. Please try again later.",
      },
    };
  }

  const data = await res.json();

  return {
    success: true,
    data: {
      accessToken: data.access_token,
      refreshToken: data.refresh_token,
    },
  };
};

export default verifyAccount;
