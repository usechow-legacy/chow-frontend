import { isEqual } from "lodash";
import { buildApiLink } from "~/constants";

type SendVerificationEmailInput = {
  email: string;
};

type SendVerificationEmailOutput = {
  success: boolean;
  formError?: string;
};

const sendVerificationEmail = async ({
  email,
}: SendVerificationEmailInput): Promise<SendVerificationEmailOutput> => {
  const res = await fetch(buildApiLink("/auth/send-verify-email"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
    }),
  });

  if (isEqual(res.status, 400)) {
    return {
      success: false,
      formError: "Inserisci un indirizzo email valido.",
    };
  }

  if (!isEqual(res.status, 200)) {
    return {
      success: false,
      formError: "Si è verificato un errore, riprova più tardi.",
    };
  }

  return {
    success: true,
  };
};

export default sendVerificationEmail;
