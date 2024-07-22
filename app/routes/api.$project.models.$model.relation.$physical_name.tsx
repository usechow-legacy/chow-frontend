import type { LoaderFunctionArgs } from "@remix-run/node";
import { getRelationData } from "~/services/content.service";
import { getProjectByPhysicalName } from "~/services/projects.service";
import { getAccessTokenAndPayload } from "~/utils/session.server";

export async function loader({ request, params }: LoaderFunctionArgs) {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const project = await getProjectByPhysicalName(accessToken, params.project as string);

  const response = await getRelationData({
    apiKey: project.apiKey!,
    fieldPhysicalName: params.physical_name as string,
  });

  if (!response.success) {
    throw new Error(response.error as string);
  }

  return { ...response, data: response.data.data };
}
