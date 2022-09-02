import type { LoaderFunction, MetaFunction } from "@remix-run/node";
import { useNavigate } from "@remix-run/react";
import Logo from "~/components/ui/logo";
import PrimaryButton from "~/components/ui/primaryButton";
import { routes } from "~/constants";
import { redirectIfLogged } from "~/utils/session.server";

export const meta: MetaFunction = () => ({
  title: "Password aggiornata | Chow",
});

export const loader: LoaderFunction = async ({ request }) => {
  await redirectIfLogged(request);

  return null;
};

export default function CheckYourEmail() {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center w-full h-full">
      <div className="flex flex-col w-full px-8 py-8 space-y-8 sm:w-2/3 lg:w-2/5 xl:w-2/5 2xl:w-2/5">
        <div className="flex justify-center w-full">
          <Logo size="xl" />
        </div>
        <div className="space-y-4">
          <h1 className="text-3xl font-bold text-center">
            Password aggiornata
          </h1>
          <p className="text-sm text-center text-gray-40">
            Da ora puoi utilizzare la nuova password per accedere a Chow!
          </p>
        </div>
        <PrimaryButton
          type="button"
          onClick={() => {
            navigate(routes.auth.login);
          }}
        >
          Accedi
        </PrimaryButton>
      </div>
    </div>
  );
}
