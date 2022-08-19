import type {
  ActionFunction,
  LoaderFunction,
  MetaFunction,
} from "@remix-run/node";
import { json } from "@remix-run/node";
import {
  Form,
  useActionData,
  useLoaderData,
  useTransition,
} from "@remix-run/react";
import { IoArrowBack, IoMail } from "react-icons/io5";
import { Input } from "~/components/ui/input";
import InputMessage from "~/components/ui/inputMessage";
import Logo from "~/components/ui/logo";
import PrimaryButton from "~/components/ui/primaryButton";
import { routes } from "~/constants";
import { forgotPassword, redirectIfLogged } from "~/utils/session.server";
import { validateEmail } from "~/utils/validation";

type LoaderDataType = {
  email: string;
};

type ActionDataType = {
  successMessage?: string;
  formError?: string;
  fields?: { email?: string };
};

export const meta: MetaFunction = () => ({
  title: "Controlla la tua email | Chow",
});

export const loader: LoaderFunction = async ({ request }) => {
  await redirectIfLogged(request);

  const url = new URL(request.url);
  const email = url.searchParams.get("email");

  return json<LoaderDataType>({ email: email ?? "" });
};

export const action: ActionFunction = async ({
  request,
}): Promise<ActionDataType> => {
  const body = await request.formData();
  const email = body.get("email") as string;

  const formError = validateEmail(email);

  const sent = await forgotPassword({ email });

  if (formError || !sent) {
    return {
      formError: "Si è verificato un errore, riprova più tardi.",
      fields: { email },
    };
  }

  return {
    successMessage: "Ti abbiamo inviato un'email per cambiare la password.",
    fields: { email },
  };
};

export default function CheckYourEmail() {
  const { email } = useLoaderData<LoaderDataType>();
  const actionData = useActionData<ActionDataType>();
  const transition = useTransition();

  const loading = transition.state === "submitting";

  console.log(actionData);

  return (
    <div className="flex items-center justify-center w-full h-full">
      <div className="flex flex-col w-full px-8 py-8 space-y-8 sm:w-2/3 lg:w-2/5 xl:w-2/5 2xl:w-2/5">
        <div className="flex justify-center w-full">
          <Logo size="xl" />
        </div>
        <div className="space-y-4">
          <h1 className="text-3xl font-bold text-center">
            Controlla la tua email
          </h1>
          <p className="text-sm text-center text-gray-40">
            Abbiamo inviato una email all’indirizzo{" "}
            <span className="font-semibold text-black">{email}</span>, segui le
            istruzioni ed ottieni una nuova password!
          </p>
        </div>
        <Form method="post" className="flex flex-col text-center">
          <input type="hidden" name="email" value={email} />

          <InputMessage error={actionData?.formError} type="error" />
          <InputMessage error={actionData?.successMessage} type="info" />

          {actionData && <div className="h-4" />}

          <PrimaryButton type="submit" loading={loading}>
            Reinvia email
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
