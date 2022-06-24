import type { ActionFunction, MetaFunction } from "@remix-run/node";
import { useActionData, useTransition } from "@remix-run/react";
import { Button, Input } from "chow-components";
import { User, Lock } from "iconsax-react";
import { isEqual, isNull } from "lodash";
import { createUserSession, login } from "~/utils/session.server";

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

export const action: ActionFunction = async ({
  request,
}): Promise<Response | ActionData> => {
  const url = new URL(request.url);
  const redirectTo = url.searchParams.get("redirectTo");
  console.log({ redirectTo });

  const body = await request.formData();
  const email = body.get("email") as string;
  const password = body.get("password") as string;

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

  // TODO: reindizdirizzare alla pagina contenuta in redirectTo
  return createUserSession(data.token, "/");
};

export default function Login() {
  const actionData = useActionData<ActionData>();
  const transition = useTransition();

  return (
    <div className="flex justify-center items-center w-full h-full">
      <div className="flex flex-col px-8 py-8 rounded-lg">
        <h1 className="text-2xl font-bold text-center">Login</h1>
        <div className="h-4" />
        <form action="/login" method="post" className="flex flex-col w-80">
          <fieldset disabled={isEqual(transition, "submitting")}>
            <div className="space-y-4">
              <div className="flex flex-col space-y-1">
                <Input
                  name="email"
                  type="text"
                  label="Email"
                  placeholder="example@example.com"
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
            <Button variant="primary">Accedi</Button>
          </fieldset>
        </form>
        <div className="h-4" />
      </div>
    </div>
  );
}

// TODO: il componente button non accetta il parametro type="submit"
