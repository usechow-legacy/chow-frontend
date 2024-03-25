import type { LoaderFunctionArgs } from "@remix-run/node";
import { createPaymentIntent } from "~/services/payments.service";
import { getAccessTokenAndPayload } from "~/utils/session.server";

export async function loader({ request, params }: LoaderFunctionArgs) {
  const { accessToken } = await getAccessTokenAndPayload(request);

  if (!accessToken || !params.id) {
    return { success: false, error: "Si è verificato un errore durante la creazione del payment intent" };
  }

  return createPaymentIntent({ accessToken, planId: params.id });
}
