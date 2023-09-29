import type {
  ActionFunction,
  LoaderFunction,
  MetaFunction,
} from "@remix-run/node";
import {
  Form,
  useActionData,
  useLoaderData,
  useNavigation,
} from "@remix-run/react";
import { isEmpty, isUndefined } from "lodash";
import { Input } from "~/components/ui/input";
import type { FieldErrors } from "~/interfaces/auth/fieldErrors";
import {
  createUserSession,
  login,
  redirectIfLogged,
} from "~/utils/session.server";
import { validateEmail, validatePassword } from "~/utils/validation";
import Logo from "~/components/ui/logo";
import InputMessage from "~/components/ui/inputMessage";
import getRedirectUrl from "~/utils/getRedirectUrl";
import { routes } from "~/constants";
import Button from "~/components/core/button";
import { HiOutlineEnvelopeOpen, HiOutlineLockClosed } from "react-icons/hi2";

type LoaderData = { redirectTo?: string };

type ActionData = {
  formError?: string;
  fieldErrors?: FieldErrors;
  fields?: { email?: string; password?: string };
};

export const meta: MetaFunction = () => [
  {
    title: "Login | Chow",
  },
];

export const loader: LoaderFunction = async ({ request }) => {
  await redirectIfLogged(request);

  const url = new URL(request.url);
  const redirectTo = url.searchParams.get("redirectTo");

  return { redirectTo: redirectTo };
};

export const action: ActionFunction = async ({
  request,
}): Promise<Response | ActionData> => {
  const body = await request.formData();
  const email = body.get("email") as string;
  const password = body.get("password") as string;
  const redirectTo = body.get("redirectTo") as string;

  const fieldErrors = {
    email: validateEmail(email),
    password: validatePassword(password),
  };

  if (Object.values(fieldErrors).some(Boolean)) {
    return { fieldErrors, fields: { email, password } };
  }

  const data = await login({ email, password });

  if (!data.success) {
    return { formError: data.error };
  }

  return createUserSession(
    data.accessToken!,
    data.refreshToken!,
    isEmpty(redirectTo) ? "/" : redirectTo
  );
};

export default function Login() {
  const loaderData = useLoaderData<LoaderData>();
  const actionData = useActionData<ActionData>();
  const navigation = useNavigation();

  const loading = navigation.state === "submitting";

  return (
    <div className="flex items-center justify-center w-full h-full">
      <div className="flex flex-col w-full px-8 py-8 space-y-8 sm:w-2/3 lg:w-2/5 xl:w-2/5 2xl:w-2/5">
        <div className="flex justify-center w-full">
          <Logo size="xl" />
        </div>
        <h1 className="text-3xl font-bold text-center">Accedi</h1>
        <Form method="POST" className="flex flex-col">
          <input
            type="hidden"
            name="redirectTo"
            value={loaderData.redirectTo}
          />
          <fieldset disabled={loading}>
            <div className="space-y-4">
              <div className="flex flex-col space-y-1">
                <Input
                  name="email"
                  type="email"
                  label="Email"
                  placeholder="example@example.com"
                  defaultValue={actionData?.fields?.email}
                  icon={HiOutlineEnvelopeOpen}
                  error={actionData?.fieldErrors?.email}
                />
              </div>

              <div className="flex flex-col space-y-2">
                <Input
                  name="password"
                  type="password"
                  label="Password"
                  placeholder="Password"
                  defaultValue={actionData?.fields?.password}
                  icon={HiOutlineLockClosed}
                  error={actionData?.fieldErrors?.password}
                />

                <div className="flex flex-row justify-end">
                  <a
                    href={routes.auth.forgotPassword}
                    className="text-sm text-gray-40"
                  >
                    Password dimenticata?
                  </a>
                </div>

                {_getFormError(
                  loaderData.redirectTo ?? "/",
                  actionData?.formError
                )}
              </div>
            </div>
          </fieldset>

          <div className="h-2" />
          <Button type="submit" loading={loading}>
            Accedi
          </Button>
        </Form>

        <div className="flex flex-row justify-center">
          <div className="flex flex-row space-x-2 text-gray-40">
            <p className="text-sm">Non possiedi ancora un account?</p>
            <a
              href={getRedirectUrl(routes.auth.signup, loaderData.redirectTo)}
              className="text-sm font-semibold underline text-success"
            >
              Crealo subito!
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

const _getFormError = (redirectTo: string, formError?: string) => {
  if (isUndefined(formError)) {
    return null;
  }

  if (formError === "ACCOUNT_NOT_VERIFIED") {
    return (
      <InputMessage type="info">
        <p>
          Prima di poter accedere devi verificare il tuo account,{" "}
          <a
            href={getRedirectUrl(routes.auth.sendVerificationEmail, redirectTo)}
            className="font-semibold underline"
          >
            verificalo ora!
          </a>
        </p>
      </InputMessage>
    );
  }

  if (formError === "WRONG_CREDENTIALS") {
    return <InputMessage error={"Credenziali errate."} type="error" />;
  }

  return (
    <InputMessage
      error={"Si è verificato un errore, riprova più tardi."}
      type="error"
    />
  );
};
