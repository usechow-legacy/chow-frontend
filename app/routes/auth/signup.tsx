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
  useNavigation,
} from "@remix-run/react";
import {
  HiOutlineEnvelopeOpen,
  HiOutlineLockClosed,
  HiOutlineUser,
} from "react-icons/hi2";
import Button from "~/components/core/button";
import { Input } from "~/components/ui/input";
import InputMessage from "~/components/ui/inputMessage";
import Logo from "~/components/ui/logo";
import { routes } from "~/constants";
import type { FieldErrors } from "~/interfaces/auth/fieldErrors";
import getRedirectUrl from "~/utils/getRedirectUrl";
import { getSessionTokens, signup } from "~/utils/session.server";
import {
  validateEmail,
  validateName,
  validatePassword,
} from "~/utils/validation";

type LoaderData = { redirectTo?: string };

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

export const meta: MetaFunction = () => [
  {
    title: "Signup | Chow",
  },
];

export const loader: LoaderFunction = async ({ request }) => {
  const token = await getSessionTokens(request);

  if (token) {
    return redirect("/");
  }

  const url = new URL(request.url);
  const redirectTo = url.searchParams.get("redirectTo");

  return { redirectTo: redirectTo };
};

export const action: ActionFunction = async ({ request }) => {
  const body = await request.formData();
  const firstname = body.get("firstname") as string;
  const lastname = body.get("lastname") as string;
  const email = body.get("email") as string;
  const password = body.get("password") as string;
  const redirectTo = body.get("redirectTo") as string;

  const fieldErrors = {
    name: validateName(firstname, lastname),
    email: validateEmail(email),
    password: validatePassword(password),
  };

  if (Object.values(fieldErrors).some(Boolean)) {
    return { fieldErrors, fields: { email, password } };
  }

  const data = await signup({ firstname, lastname, email, password });

  if (!data.success) {
    return {
      formError: data.formError,
      fieldErrors: data.fieldErrors,
      fields: { firstname, lastname, email, password },
    };
  }

  return redirect(getRedirectUrl(routes.auth.verifyAccount(email), redirectTo));
};

export default function Signup() {
  const loaderData = useLoaderData<LoaderData>();
  const actionData = useActionData<ActionData>();
  const navigation = useNavigation();

  const loading = navigation.state === "submitting";

  return (
    <div className="flex items-center justify-center w-full h-full">
      <div className="flex flex-col px-8 py-8 space-y-8 sm:w-2/3 lg:w-2/5 xl:w-2/5 2xl:w-2/5">
        <div className="flex justify-center w-full">
          <Logo size="xl" />
        </div>
        <h1 className="text-3xl font-bold text-center">Iscriviti</h1>
        <Form method="POST" className="flex flex-col">
          <input
            type="hidden"
            name="redirectTo"
            value={loaderData.redirectTo}
          />

          <fieldset disabled={loading}>
            <div className="space-y-4">
              <div className="flex flex-col space-y-1">
                <div className="grid grid-cols-2 gap-x-4">
                  <Input
                    name="firstname"
                    type="text"
                    label="Nome"
                    placeholder="Mario"
                    icon={HiOutlineUser}
                  />
                  <Input
                    name="lastname"
                    type="text"
                    label="Cognome"
                    placeholder="Rossi"
                    icon={HiOutlineUser}
                  />
                </div>
                <InputMessage
                  error={actionData?.fieldErrors?.name}
                  type="error"
                />
              </div>

              <Input
                name="email"
                type="email"
                label="Email"
                placeholder="mario.rossi@email.com"
                defaultValue={actionData?.fields?.email}
                icon={HiOutlineEnvelopeOpen}
                error={actionData?.fieldErrors?.email}
              />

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

                <InputMessage error={actionData?.formError} type="error" />
              </div>
            </div>
          </fieldset>

          <div className="h-4" />
          <Button type="submit" loading={loading}>
            Iscriviti
          </Button>
        </Form>

        <div className="flex flex-row justify-center">
          <div className="flex flex-row space-x-2 text-gray-40">
            <p className="text-sm">Possiedi già un account?</p>
            <a
              href={getRedirectUrl(routes.auth.login, loaderData.redirectTo)}
              className="text-sm font-semibold underline text-success"
            >
              Accedi!
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
