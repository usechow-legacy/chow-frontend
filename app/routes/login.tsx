import type {
  ActionFunction,
  LoaderFunction,
  MetaFunction,
} from "@remix-run/node";
import {
  Form,
  useActionData,
  useLoaderData,
  useTransition,
} from "@remix-run/react";
import { User, Lock } from "iconsax-react";
import { isEmpty, isEqual, isNull } from "lodash";
import { Button } from "~/components/ui";
import { Input } from "~/components/ui/input";
import { createUserSession, login } from "~/utils/session.server";

type LoaderData = { redirectTo?: string };

type ActionData = {
  formError?: string;
  fieldErrors?: {
    email?: string;
    password?: string;
  };
  fields?: { email?: string; password?: string };
};

const validateLoginEmail = (email: string) => {
  if (email.length < 3) {
    return "Implemetare validazione email.";
  }
};
const validateLoginPassword = (password: string) => {
  if (password.length < 6) {
    return "La password deve contenere almeno 6 caratteri.";
  }
};

export const meta: MetaFunction = () => ({
  title: "Login | Chow",
});

export const loader: LoaderFunction = ({ request }) => {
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
    email: validateLoginEmail(email),
    password: validateLoginPassword(password),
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

  const loading = transition.state === "loading";
  console.log({ transition });

  return (
    <div className="flex justify-center items-center w-full h-full">
      <div className="flex flex-col px-8 py-8 rounded-lg">
        <h1 className="text-2xl font-bold text-center">Login</h1>
        <div className="h-4" />
        <Form method="post" className="flex flex-col w-80">
          <input
            type="hidden"
            name="redirectTo"
            value={loaderData.redirectTo}
          />
          <fieldset disabled={isEqual(transition, "submitting")}>
            <div className="space-y-4">
              <div className="flex flex-col space-y-1">
                <Input
                  name="email"
                  type="text"
                  label="Email"
                  placeholder="example@example.com"
                  defaultValue={actionData?.fields?.email}
                  icon={User}
                />
                {actionData?.fieldErrors?.email && (
                  <span className="text-red-500 text-sm">
                    {actionData.fieldErrors.email}
                  </span>
                )}
              </div>

              <div>
                <div className="flex flex-col space-y-2">
                  <div className="flex flex-col space-y-1">
                    <Input
                      name="password"
                      type="password"
                      label="Password"
                      placeholder="Password"
                      defaultValue={actionData?.fields?.password}
                      icon={Lock}
                    />
                    {actionData?.fieldErrors?.password && (
                      <span className="text-red-500 text-sm">
                        {actionData.fieldErrors.password}
                      </span>
                    )}
                  </div>

                  <div>
                    <div className="flex flex-row justify-end">
                      <a
                        href="/forgot-password"
                        className="text-sm text-gray-400"
                      >
                        Password dimenticata?
                      </a>
                    </div>

                    {actionData?.formError && (
                      <span className="text-red-500 text-sm">
                        {actionData.formError}
                      </span>
                    )}
                  </div>
                </div>

                <div className="h-2" />
              </div>
            </div>

            <div className="h-2" />
            <Button variant="primary" type="submit">
              {loading ? "Caricamento..." : "Accedi"}
            </Button>
          </fieldset>
        </Form>
        <div className="h-4" />
      </div>
    </div>
  );
}
