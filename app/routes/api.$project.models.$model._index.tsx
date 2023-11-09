import type { LoaderFunctionArgs } from "@remix-run/node";
import { json } from "@remix-run/node";
import { getModel } from "~/services/models.service";
import { getAccessTokenAndPayload } from "~/utils/session.server";

export async function loader({ request, params }: LoaderFunctionArgs) {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const response = await getModel({
    token: accessToken,
    project: params.project as string,
    model: params.model as string,
  });

  if (!response.success) {
    console.log({ message: "getModel", response });
    throw new Error(response.error);
  }

  return json({
    data: response.data,
  });
}
