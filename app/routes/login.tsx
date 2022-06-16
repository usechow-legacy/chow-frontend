import type { ActionFunction } from "@remix-run/node";
import { useActionData } from "@remix-run/react";
import { Button, Input } from "chow-components";
import { User, Lock } from "iconsax-react";

export const action: ActionFunction = async ({ request }) => {
  const body = await request.formData();
  const credentials = {
    email: body.get("email"),
    password: body.get("password"),
  };

  const res = await fetch("http://api.usechow.com/v1/auth/login", {
    method: "POST",
    body: JSON.stringify({
      email: body.get("email"),
      password: body.get("password"),
    }),
  });

  const data = await res.json();
  console.log({ data });

  return credentials;
};

export default function Login() {
  const data = useActionData();

  return (
    <div className="flex justify-center items-center w-full h-full">
      <div className="flex flex-col px-8 py-8 rounded-lg">
        <h1 className="text-2xl font-bold text-center">Login</h1>
        <div className="h-4" />
        <form action="/login" method="post" className="flex flex-col w-80">
          <div className="space-y-4">
            <Input
              name="email"
              type="text"
              label="Email"
              placeholder="example@example.com"
              icon={User}
            />
            <div>
              <Input
                name="password"
                type="password"
                label="Password"
                placeholder="Password"
                icon={Lock}
              />
              <div className="h-2" />
              <div className="flex flex-row items-center space-x-2">
                <input type="checkbox" name="remember" id="remember" />
                <label htmlFor="remember">Ricordami</label>
              </div>
            </div>
          </div>
          <div className="h-6" />
          <Button variant="primary">Accedi</Button>
        </form>
        <div className="h-4" />
        <a
          href="/forgot-password"
          className="text-sm text-center text-gray-400"
        >
          Password dimenticata?
        </a>
      </div>
    </div>
  );
}

// TODO: il componente button non accetta il parametro type="submit"
