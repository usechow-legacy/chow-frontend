import type {
  ActionFunction,
  LoaderFunction,
  MetaFunction,
} from "@remix-run/node";
import { redirect } from "@remix-run/node";
import {
  Form,
  useActionData,
  useLoaderData,
  useTransition,
} from "@remix-run/react";
import { IoMail, IoLockClosed } from "react-icons/io5";
import { isEmpty, isNull } from "lodash";
import { Input } from "~/components/ui/input";
import type { FieldErrors } from "~/interfaces/auth/fieldErrors";
import { createUserSession, getUserToken, login } from "~/utils/session.server";
import { validateEmail, validatePassword } from "~/utils/validation";
import Logo from "~/components/ui/logo";
import PrimaryButton from "~/components/ui/primaryButton";
import InputError from "~/components/ui/inputError";
import getRedirectUrl from "~/utils/getRedirectUrl";

type LoaderData = { redirectTo?: string };

type ActionData = {
  formError?: string;
  fieldErrors?: FieldErrors;
  fields?: { email?: string; password?: string };
};

export const meta: MetaFunction = () => ({
  title: "Login | Chow",
});

export const loader: LoaderFunction = async ({ request }) => {
  const token = await getUserToken(request);

  if (token) {
    return redirect("/");
  }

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

  if (isNull(data)) {
    return {
      formError: "Email o password errati.",
      fields: { email, password },
    };
  }

  return createUserSession(data.token, isEmpty(redirectTo) ? "/" : redirectTo);
};

export default function Login() {
  const loaderData = useLoaderData<LoaderData>();
  const actionData = useActionData<ActionData>();
  const transition = useTransition();

  const loading = transition.state === "submitting";

  return (
    <div className="flex items-center justify-center w-full h-full">
      <div className="flex flex-col w-full px-8 py-8 space-y-8 rounded-lg sm:w-2/3 lg:w-2/5 xl:w-2/5 2xl:w-2/5">
        <div className="flex justify-center w-full">
          <Logo size="xl" />
        </div>
        <h1 className="text-3xl font-bold text-center">Accedi</h1>
        <Form method="post" className="flex flex-col">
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
                  icon={IoMail}
                  error={actionData?.fieldErrors?.email}
                />
              </div>

              <div>
                <div className="flex flex-col space-y-2">
                  <Input
                    name="password"
                    type="password"
                    label="Password"
                    placeholder="Password"
                    defaultValue={actionData?.fields?.password}
                    icon={IoLockClosed}
                    error={actionData?.fieldErrors?.password}
                  />

                  <div>
                    <div className="flex flex-row justify-end">
                      <a
                        href="/forgot-password"
                        className="text-sm text-gray-40"
                      >
                        Password dimenticata?
                      </a>
                    </div>

                    <InputError error={actionData?.formError} />
                  </div>
                </div>

                <div className="h-2" />
              </div>
            </div>
          </fieldset>
          <div className="h-2" />
          <PrimaryButton type="submit" loading={loading}>
            Accedi
          </PrimaryButton>
        </Form>
        <div className="flex flex-row justify-center">
          <div className="flex flex-row space-x-2 text-gray-40">
            <p className="text-sm">Non possiedi ancora un account?</p>
            <a
              href={getRedirectUrl("/signup", loaderData.redirectTo)}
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
