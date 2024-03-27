import { type LoaderFunctionArgs } from "@remix-run/node";
import { activateProject } from "~/services/payments.service";
import { getAccessTokenAndPayload } from "~/utils/session.server";

export async function loader({ request, params }: LoaderFunctionArgs) {
  const { accessToken } = await getAccessTokenAndPayload(request);

  if (!accessToken || !params.session_id) {
    return {
      success: false,
      error: "Si è verificato un errore durante l'attivazione del progetto, contatta la nostra assistenza.",
    };
  }

  const response = await activateProject({
    accessToken,
    sessionId: params.session_id,
  });

  if (!response.success || !response.data) {
    return {
      success: false,
      error: "Si è verificato un errore durante l'attivazione del progetto, contatta la nostra assistenza.",
    };
  }

  return response;
}
