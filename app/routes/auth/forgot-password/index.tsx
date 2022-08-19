import type {
  ActionFunction,
  LoaderFunction,
  MetaFunction,
} from "@remix-run/node";
import { redirect } from "@remix-run/node";
import { Form, useActionData, useTransition } from "@remix-run/react";
import { IoMail, IoArrowBack } from "react-icons/io5";
import { Input } from "~/components/ui/input";
import Logo from "~/components/ui/logo";
import PrimaryButton from "~/components/ui/primaryButton";
import { routes } from "~/constants";
import { forgotPassword, redirectIfLogged } from "~/utils/session.server";
import { validateEmail } from "~/utils/validation";

type ActionData = {
  formError?: string;
  fields?: { email?: string };
};

export const meta: MetaFunction = () => ({
  title: "Password dimenticata | Chow",
});

export const loader: LoaderFunction = async ({ request }) => {
  await redirectIfLogged(request);

  return null;
};

export const action: ActionFunction = async ({
  request,
}): Promise<Response | ActionData> => {
  const body = await request.formData();
  const email = body.get("email") as string;

  const formError = validateEmail(email);
  if (formError) {
    return { formError, fields: { email } };
  }

  const sent = await forgotPassword({ email });
  console.log({ sent });

  if (!sent) {
    return {
      formError: "Si è verificato un errore, riprova più tardi.",
      fields: { email },
    };
  }

  return redirect(routes.auth.checkEmail(email));
};

export default function ForgotPassword() {
  const actionData = useActionData<ActionData>();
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
            Recupera la password
          </h1>
          <p className="text-center text-gray-40">
            Hai dimenticato la password? Non preoccuparti! Invieremo le
            istruzioni per recuperare la password alla tua email.
          </p>
        </div>
        <Form method="post" className="flex flex-col">
          <fieldset disabled={loading}>
            <Input
              name="email"
              type="email"
              label="Email"
              placeholder="example@example.com"
              defaultValue={actionData?.fields?.email}
              icon={IoMail}
              error={actionData?.formError}
            />
          </fieldset>

          <div className="h-4" />
          <PrimaryButton type="submit" loading={loading}>
            Invia email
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
