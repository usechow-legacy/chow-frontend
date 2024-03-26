import { redirect, type LoaderFunctionArgs } from "@remix-run/node";
import { createSubscription } from "~/services/payments.service";
import { getAccessTokenAndPayload } from "~/utils/session.server";

export async function loader({ request, params }: LoaderFunctionArgs) {
  const { accessToken, payload } = await getAccessTokenAndPayload(request);

  if (!accessToken || !params.id || !params.project) {
    return { success: false, error: "Si è verificato un errore durante la creazione del payment intent" };
  }

  const response = await createSubscription({
    accessToken,
    email: payload.email,
    projectPhysicalName: params.project,
    priceId: params.id,
  });

  if (!response.success || !response.data?.url) {
    return { success: false, error: "Si è verificato un errore durante la creazione del payment intent" };
  }

  return redirect(response.data.url, { status: 303 });
}
