import type {
  ActionFunction,
  LoaderFunction,
  MetaFunction,
} from "@remix-run/node";
import { json } from "@remix-run/node";
import { redirect } from "@remix-run/node";
import {
  Form,
  useActionData,
  useLoaderData,
  useTransition,
} from "@remix-run/react";
import { HiArrowLeft, HiOutlineEnvelopeOpen } from "react-icons/hi2";
import Button from "~/components/core/button";
import { Input } from "~/components/ui/input";
import Logo from "~/components/ui/logo";
import { routes } from "~/constants";
import sendVerificationEmail from "~/services/auth/sendVerificationEmail.service";
import getRedirectUrl from "~/utils/getRedirectUrl";
import { redirectIfLogged } from "~/utils/session.server";
import { validateEmail } from "~/utils/validation";

type LoaderDataType = {
  redirectTo: string;
};

type ActionDataType = {
  formError?: string;
  fields?: { email?: string };
};

export const meta: MetaFunction = () => ({
  title: "Verifica il tuo account | Chow",
});

export const loader: LoaderFunction = async ({ request }) => {
  await redirectIfLogged(request);

  const url = new URL(request.url);
  const redirectTo = url.searchParams.get("redirectTo");

  return json<LoaderDataType>({
    redirectTo: redirectTo ?? "",
  });
};

export const action: ActionFunction = async ({
  request,
}): Promise<Response | ActionDataType> => {
  const body = await request.formData();
  const email = body.get("email") as string;
  const redirectTo = body.get("redirectTo") as string;

  const formError = validateEmail(email);
  if (formError) {
    return { formError, fields: { email } };
  }

  const response = await sendVerificationEmail({ email });

  if (!response.success) {
    return {
      formError: "Si è verificato un errore, riprova più tardi.",
      fields: { email },
    };
  }

  return redirect(getRedirectUrl(routes.auth.verifyAccount(email), redirectTo));
};

export default function SendVerifyEmail() {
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
            Per poter accedere a Chow è necessario verificare il tuo indirizzo
            email, così da poterti contattare in futuro.
          </p>
        </div>
        <Form method="POST" className="flex flex-col">
          <input
            type="hidden"
            name="redirectTo"
            value={loaderData.redirectTo}
          />
          <fieldset disabled={loading}>
            <Input
              name="email"
              type="email"
              label="Email"
              placeholder="mario.rossi@email.com"
              defaultValue={actionData?.fields?.email}
              icon={HiOutlineEnvelopeOpen}
              error={actionData?.formError}
            />
          </fieldset>

          <div className="h-4" />
          <Button type="submit" loading={loading}>
            Invia email
          </Button>
        </Form>

        <a
          href={routes.auth.login}
          className="flex flex-row items-center justify-center space-x-2 text-sm transition-colors text-gray-40 hover:text-black"
        >
          <HiArrowLeft />
          <p>Torna al login</p>
        </a>
      </div>
    </div>
  );
}
