import { Button, Input } from "chow-components";
import { User, Lock } from "iconsax-react";

export default function Login() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="flex flex-col py-8 px-8 rounded-lg">
        <h1 className="text-center text-2xl font-bold">Login</h1>
        <div className="h-4" />
        <form action="/login" method="post" className="flex flex-col w-80">
          <div className="space-y-4">
            <Input
              type="text"
              label="email"
              placeholder="example@example.com"
              icon={User}
            />
            <div>
              <Input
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
          className="text-center text-sm text-gray-400"
        >
          Password dimenticata?
        </a>
      </div>
    </div>
  );
}

// TODO: il componente button non accetta il parametro type="submit"
