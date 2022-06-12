export const action = (data: any) => {
  console.log(data);
  return null;
};

export default function Login() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="flex flex-col py-8 px-8 rounded-lg">
        <h1 className="text-center text-2xl font-bold">Login</h1>
        <div className="h-4" />
        <form action="/login" method="post" className="flex flex-col w-80">
          <div className="space-y-4">
            <div className="flex flex-col space-y-1">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                name="email"
                id="email"
                placeholder="example@example.com"
                className="border py-2 px-4 rounded-md bg-gray-50"
              />
            </div>
            <div>
              <div className="flex flex-col space-y-1">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  name="password"
                  id="password"
                  placeholder="Password"
                  className="border py-2 px-4 rounded-md bg-gray-50"
                />
              </div>
              <div className="h-2" />
              <div className="flex flex-row items-center space-x-2">
                <input type="checkbox" name="remember" id="remember" />
                <label htmlFor="remember">Ricordami</label>
              </div>
            </div>
          </div>
          <div className="h-6" />
          <button type="submit" className="bg-black text-white py-2 rounded-md">
            Accedi
          </button>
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
