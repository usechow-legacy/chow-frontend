import { ActionFunction } from "@remix-run/node";
import { updateLogo } from "~/services/projects.service";
import { getAccessTokenAndPayload } from "~/utils/session.server";

export const action: ActionFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const body = await request.formData();
  const logo = body.get("logo") as File;
  console.log({ logo });

  return updateLogo({ token: accessToken, project: params.project!, logo });
};
