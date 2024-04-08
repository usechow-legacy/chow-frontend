import { LoaderFunction, redirect } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { useEffect, useState } from "react";
import Spinner from "~/components/ui/spinner";
import { ServiceResponse } from "~/interfaces/core.type";
import { GetCustomerPortalResponse, getCustomerPortal } from "~/services/payments.service";
import { getAccessTokenAndPayload } from "~/utils/session.server";

type Loader = ServiceResponse<GetCustomerPortalResponse>;

export const loader: LoaderFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const response = await getCustomerPortal({ accessToken, projectId: params.projectSlug! });

  if (response.success) {
    throw redirect(response.data.url);
  }

  return response;
};

export default function BillingSettings() {
  const loader = useLoaderData<Loader>();
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (loader && !loader.success) {
      setError("An error occurred while trying to load the billing settings. Please try again later.");
    }
  }, [loader]);

  return (
    <div className="flex flex-row items-center justify-center w-full h-full">
      {error ? <p className="text-[0.8rem] font-medium">{error}</p> : <Spinner variant="secondary" />}
    </div>
  );
}
