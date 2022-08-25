import type {
  ActionFunction,
  LoaderFunction,
  MetaFunction,
} from "@remix-run/node";
import { redirect, json } from "@remix-run/node";
import {
  Form,
  useActionData,
  useLoaderData,
  useTransition,
} from "@remix-run/react";
import { isEmpty } from "lodash";
import { IoArrowBack } from "react-icons/io5";
import InputMessage from "~/components/ui/inputMessage";
import Logo from "~/components/ui/logo";
import OTPInput from "~/components/ui/otp/OTPInput";
import PrimaryButton from "~/components/ui/primaryButton";
import { routes } from "~/constants";
import verifyAccount from "~/services/auth/verifyAccount.service";
import { createUserSession, redirectIfLogged } from "~/utils/session.server";
import { validateVerificationCode } from "~/utils/validation";

type LoaderDataType = {
  email: string;
  redirectTo: string;
};

type ActionDataType = {
  formError?: string;
  fields?: { code?: string };
};

export const meta: MetaFunction = () => ({
  title: "Verifica il tuo account | Chow",
});

export const loader: LoaderFunction = async ({ request }) => {
  await redirectIfLogged(request);

  const url = new URL(request.url);
  const email = url.searchParams.get("email");
  const redirectTo = url.searchParams.get("redirectTo");

  return json<LoaderDataType>({
    email: email ?? "",
    redirectTo: redirectTo ?? "",
  });
};

export const action: ActionFunction = async ({
  request,
}): Promise<Response | ActionDataType> => {
  const body = await request.formData();
  const code = _getOtpCode(body);
  const email = body.get("email") as string;
  const redirectTo = body.get("redirectTo") as string;

  const formError = validateVerificationCode(code);
  if (formError) {
    return { formError, fields: { code } };
  }

  const response = await verifyAccount({ code, email });

  if (!response.success) {
    return { formError: response.formError };
  }

  if (!response.accessToken || !response.refreshToken) {
    return { formError: "Errore durante la verifica dell'account." };
  }

  return createUserSession(
    response.accessToken,
    response.refreshToken,
    isEmpty(redirectTo) ? "/" : redirectTo
  );
};

export default function VerifyAccount() {
  const loaderData = useLoaderData<LoaderDataType>();
  const actionData = useActionData<ActionDataType>();
  const transition = useTransition();

  const loading = transition.state === "submitting";

  return (
    <div className="flex items-center justify-center w-full h-full">
      <div className="flex flex-col w-full px-8 py-8 space-y-8 sm:w-2/3 lg:w-2/5 xl:w-2/5 2xl:w-2/5">
        <div className="flex justify-center w-full">
          <Logo size="xl" />
        </div>
        <div className="space-y-4">
          <h1 className="text-3xl font-bold text-center">
            Verifica il tuo account
          </h1>
          <p className="text-sm text-center text-gray-40">
            Abbiamo inviato una email all’indirizzo{" "}
            <span className="font-semibold text-black">{loaderData.email}</span>
            , segui le istruzioni e verifica il tuo account!
          </p>
        </div>
        <Form method="post" className="flex flex-col">
          <input type="hidden" name="email" value={loaderData.email} />
          <input
            type="hidden"
            name="redirectTo"
            value={loaderData.redirectTo}
          />
          <fieldset disabled={loading} className="space-y-2">
            <OTPInput />
            <div className="flex justify-center w-full">
              <InputMessage type="error" error={actionData?.formError} />
            </div>
          </fieldset>

          <div className="h-4" />
          <PrimaryButton type="submit" loading={loading}>
            Verifica
          </PrimaryButton>
        </Form>

        <a
          href={routes.auth.login}
          className="flex flex-row items-center justify-center space-x-2 text-sm transition-colors text-gray-40 hover:text-black"
        >
          <IoArrowBack />
          <p>Torna al login</p>
        </a>
      </div>
    </div>
  );
}

const _getOtpCode = (body: FormData) => {
  const otpCode = [];

  for (let i = 0; i < 6; i++) {
    otpCode.push(body.get(`otp_${i}`));
  }

  return otpCode.join("");
};
