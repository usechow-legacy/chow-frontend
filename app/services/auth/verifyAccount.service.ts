import { isEqual } from "lodash";
import { buildApiLink } from "~/constants";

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
}: VerifyAccountInput): Promise<VerifyAccountOutput> => {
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

  if (isEqual(res.status, 400)) {
    return {
      success: false,
      formError: "Il codice inserito è scaduto o non valido.",
    };
  }

  if (!isEqual(res.status, 200)) {
    return {
      success: false,
      formError: "Si è verificato un errore, riprova più tardi.",
    };
  }

  const data = await res.json();

  return {
    success: true,
    accessToken: data.access_token,
    refreshToken: data.refresh_token,
  };
};

export default verifyAccount;
