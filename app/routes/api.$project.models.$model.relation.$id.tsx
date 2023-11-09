import type { LoaderFunctionArgs } from "@remix-run/node";
import { json } from "@remix-run/node";
import { getRelationData } from "~/services/content.service";
import { getProjectByPhysicalName } from "~/services/projects.service";
import { getAccessTokenAndPayload } from "~/utils/session.server";

export async function loader({ request, params }: LoaderFunctionArgs) {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const project = await getProjectByPhysicalName(
    accessToken,
    params.project as string
  );

  const response = await getRelationData({
    apiKey: project.apiKey!,
    id: params.id as string,
  });

  if (!response.success) {
    console.log({ message: "getRelationData", response });
    throw new Error(response.error);
  }

  return json({
    data: response.data,
  });
}
