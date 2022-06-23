import type { ActionFunction } from "@remix-run/node";
import { useActionData, useTransition } from "@remix-run/react";
import { Button, Input } from "chow-components";
import { User, Lock } from "iconsax-react";
import { isEqual } from "lodash";

export const action: ActionFunction = async ({ request }) => {
  const body = await request.formData();
  const credentials = {
    email: body.get("email"),
    password: body.get("password"),
  };

  const res = await fetch("http://api.usechow.com/v1/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credentials),
  });

  try {
    const data = await res.json();
    if (isEqual(res.status, 400)) {
      return {
        status: false,
        error: "Compila i campi come richiesto.",
      };
    }

    if (isEqual(res.status, 401)) {
      return {
        status: false,
        error: "Non è stato trovato alcun utente con queste credenziali.",
      };
    }

    if (isEqual(res.status, 200)) {
      return {
        status: true,
        data,
      };
    }

    throw new Error("Errore sconosciuto");
  } catch (error) {
    console.log({ error });
    return {
      logged: false,
      error: "Si è verificato un errore, riprova più tardi.",
    };
  }
};

export default function Login() {
  const data = useActionData();
  const transition = useTransition();

  return (
    <div className="flex justify-center items-center w-full h-full">
      <div className="flex flex-col px-8 py-8 rounded-lg">
        <h1 className="text-2xl font-bold text-center">Login</h1>
        <div className="h-4" />
        <form action="/login" method="post" className="flex flex-col w-80">
          <fieldset disabled={isEqual(transition, "submitting")}>
            <div className="space-y-4">
              <Input
                name="email"
                type="text"
                label="Email"
                placeholder="example@example.com"
                icon={User}
              />

              <div>
                <div className="flex flex-col items-end space-y-2">
                  <Input
                    name="password"
                    type="password"
                    label="Password"
                    placeholder="Password"
                    icon={Lock}
                  />

                  <a href="/forgot-password" className="text-sm text-gray-400">
                    Password dimenticata?
                  </a>
                </div>

                <div className="h-2" />

                <div className="flex flex-row items-center space-x-2">
                  <input type="checkbox" name="remember" id="remember" />
                  <label htmlFor="remember">Ricordami</label>
                </div>
              </div>
            </div>

            <div className="h-2" />
            <Button variant="primary">Accedi</Button>
          </fieldset>
        </form>
        <div className="h-4" />

        {data?.error && (
          <div className="bg-red-50 rounded-lg py-2 px-4">
            <span className="text-red-500">{data.error}</span>
          </div>
        )}
      </div>
    </div>
  );
}

// TODO: il componente button non accetta il parametro type="submit"
