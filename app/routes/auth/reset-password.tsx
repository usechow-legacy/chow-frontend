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
import { IoArrowBack, IoLockClosed } from "react-icons/io5";
import { Input } from "~/components/ui/input";
import InputMessage from "~/components/ui/inputMessage";
import Logo from "~/components/ui/logo";
import PrimaryButton from "~/components/ui/primaryButton";
import { routes } from "~/constants";
import type { FieldErrors } from "~/interfaces/auth/fieldErrors";
import { redirectIfLogged, resetPassword } from "~/utils/session.server";
import {
  validatePassword,
  validatePasswordConfirmation,
} from "~/utils/validation";

type LoaderDataType = {
  code: string;
};

type ActionDataType = {
  formError?: string;
  fieldErrors?: FieldErrors;
  fields?: { password?: string; passwordConfirmation?: string };
};

export const meta: MetaFunction = () => ({
  title: "Crea una nuova password | Chow",
});

export const loader: LoaderFunction = async ({ request }) => {
  await redirectIfLogged(request);

  const url = new URL(request.url);
  const code = url.searchParams.get("code");

  return json<LoaderDataType>({ code: code ?? "" });
};

export const action: ActionFunction = async ({
  request,
}): Promise<Response | ActionDataType> => {
  const body = await request.formData();

  const password = body.get("password") as string;
  const passwordConfirmation = body.get("passwordConfirmation") as string;
  const code = body.get("code") as string;

  const fieldErrors = {
    password: validatePassword(password),
    passwordConfirmation: validatePasswordConfirmation(
      password,
      passwordConfirmation
    ),
  };

  if (!code) {
    return {
      formError: "Il link è scaduto o non è valido, ripeti la procedura.",
    };
  }

  if (Object.values(fieldErrors).some(Boolean)) {
    return json<ActionDataType>({
      fieldErrors,
      fields: { password, passwordConfirmation },
    });
  }

  const sent = await resetPassword({ password, passwordConfirmation, code });

  if (!sent) {
    return {
      formError: "Il link è scaduto o non è valido, ripeti la procedura.",
    };
  }

  return redirect(routes.auth.checkEmail("a"));
};

export default function ResetPassword() {
  const laoderData = useLoaderData<LoaderDataType>();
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
            Crea una nuova password
          </h1>
          <p className="text-sm text-center text-gray-40">
            Inserisci una nuova password da utilizzare per il login.
          </p>
        </div>
        <Form method="post" className="flex flex-col">
          <input type="hidden" name="code" value={laoderData.code} />
          <fieldset disabled={loading} className="space-y-4">
            <Input
              name="password"
              type="password"
              label="Password"
              placeholder="Password"
              defaultValue={actionData?.fields?.password}
              icon={IoLockClosed}
              error={actionData?.fieldErrors?.password}
            />

            <Input
              name="passwordConfirmation"
              type="password"
              label="Conferma password"
              placeholder="Conferma password"
              defaultValue={actionData?.fields?.passwordConfirmation}
              icon={IoLockClosed}
              error={actionData?.fieldErrors?.passwordConfirmation}
            />

            <div className="h-0" />
            <InputMessage error={actionData?.formError} type="error" />
          </fieldset>

          <div className="h-4" />
          <PrimaryButton type="submit" loading={loading}>
            Aggiorna password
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
