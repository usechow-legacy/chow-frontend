import type { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { generateApiLink } from "~/constants";
import { requireUserTokenAndPayload } from "~/utils/session.server";

export const loader: LoaderFunction = async ({ request, params }) => {
  const { token } = await requireUserTokenAndPayload(request);

  const modelResponse = await fetch(
    generateApiLink(`/models/${params.projectId}/${params.modelSlug}`),
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const model = await modelResponse.json();

  return model;
};

export default function ModelPage() {
  const model = useLoaderData();

  return (
    <div className="flex items-center justify-center w-full h-full">
      {model.physical_name}
    </div>
  );
}
