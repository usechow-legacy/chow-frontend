import type {
  ActionFunction,
  LoaderFunction,
  MetaFunction,
} from "@remix-run/node";
import { redirect } from "@remix-run/node";
import { Form, useActionData, useTransition } from "@remix-run/react";
import { User, Lock } from "iconsax-react";
import { isNull } from "lodash";
import { Button } from "~/components/ui";
import { Input } from "~/components/ui/input";
import type { FieldErrors } from "~/interfaces/auth/fieldErrors";
import {
  createUserSession,
  getUserToken,
  signup,
} from "~/utils/session.server";
import {
  validateEmail,
  validateName,
  validatePassword,
  validateUsername,
} from "~/utils/validation";

type ActionData = {
  formError?: string;
  fieldErrors?: FieldErrors;
  fields?: {
    firstname?: string;
    lastname?: string;
    username?: string;
    email?: string;
    password?: string;
  };
};

export const meta: MetaFunction = () => ({
  title: "Signup | Chow",
});

export const loader: LoaderFunction = async ({ request }) => {
  const token = await getUserToken(request);

  if (token) {
    return redirect("/");
  }

  return null;
};

export const action: ActionFunction = async ({ request }) => {
  const body = await request.formData();
  const firstname = body.get("firstname") as string;
  const lastname = body.get("lastname") as string;
  const username = body.get("username") as string;
  const email = body.get("email") as string;
  const password = body.get("password") as string;

  const fieldErrors = {
    name: validateName(firstname, lastname),
    username: validateUsername(username),
    email: validateEmail(email),
    password: validatePassword(password),
  };

  if (Object.values(fieldErrors).some(Boolean)) {
    return { fieldErrors, fields: { email, password } };
  }

  const data = await signup({ firstname, lastname, username, email, password });

  if (!data.success) {
    return {
      formError: data.formError,
      fieldErrors: data.fieldErrors,
      fields: { firstname, lastname, username, email, password },
    };
  }

  if (!data.user) {
    throw new Error("User must be defined.");
  }

  return createUserSession(data.user.token, "/");
};

export default function Signup() {
  const actionData = useActionData<ActionData>();
  const transition = useTransition();

  const loading = transition.state === "submitting";

  return (
    <div className="flex items-center justify-center w-full h-full">
      <div className="flex flex-col px-8 py-8 rounded-lg">
        <h1 className="text-2xl font-bold text-center">Iscriviti</h1>
        <div className="h-4" />
        <Form method="post" className="flex flex-col w-96">
          <fieldset disabled={loading}>
            <div className="space-y-4">
              <div className="flex flex-col space-y-1">
                <div className="grid grid-cols-2 gap-x-2">
                  <Input
                    name="firstname"
                    type="text"
                    label="Nome"
                    placeholder="John"
                    icon={User}
                  />
                  <Input
                    name="lastname"
                    type="text"
                    label="Cognome"
                    placeholder="Doe"
                    icon={User}
                  />
                </div>
                {actionData?.fieldErrors?.name && (
                  <span className="text-sm text-red-500">
                    {actionData.fieldErrors.name}
                  </span>
                )}
              </div>

              <div className="flex flex-col space-y-1">
                <Input
                  name="username"
                  type="text"
                  label="Nome utente"
                  placeholder="john_doe"
                  defaultValue={actionData?.fields?.email}
                  icon={User}
                />
                {actionData?.fieldErrors?.username && (
                  <span className="text-sm text-red-500">
                    {actionData.fieldErrors.username}
                  </span>
                )}
              </div>

              <div className="flex flex-col space-y-1">
                <Input
                  name="email"
                  type="email"
                  label="Email"
                  placeholder="example@example.com"
                  defaultValue={actionData?.fields?.email}
                  icon={User}
                />
                {actionData?.fieldErrors?.email && (
                  <span className="text-sm text-red-500">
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
                      <span className="text-sm text-red-500">
                        {actionData.fieldErrors.password}
                      </span>
                    )}
                  </div>

                  {actionData?.formError && (
                    <span className="text-sm text-red-500">
                      {actionData.formError}
                    </span>
                  )}
                </div>

                <div className="h-1" />
              </div>
            </div>
          </fieldset>
          <div className="h-2" />
          <Button
            variant="primary"
            type="submit"
            disabled={loading}
            loading={loading}
          >
            Iscriviti
          </Button>
        </Form>
        <div className="h-4" />
      </div>
    </div>
  );
}
