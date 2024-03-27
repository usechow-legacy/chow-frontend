import { type LoaderFunctionArgs } from "@remix-run/node";
import { deleteProject } from "~/services/projects.service";
import { getAccessTokenAndPayload } from "~/utils/session.server";

export async function loader({ request, params }: LoaderFunctionArgs) {
  const { accessToken } = await getAccessTokenAndPayload(request);

  if (!accessToken || !params.project) {
    return {
      success: false,
      error: "Si è verificato un errore durante l'eliminazione del progetto",
    };
  }

  const response = await deleteProject({
    token: accessToken,
    project: params.project,
  });

  if (!response.success) {
    return {
      success: false,
      error: "Si è verificato un errore durante l'attivazione del progetto, contatta la nostra assistenza.",
    };
  }

  return response;
}
