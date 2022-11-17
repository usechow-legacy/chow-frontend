import type { LoaderFunction } from "@remix-run/node";
import { NavLink, Outlet, useLoaderData } from "@remix-run/react";
import EditorChip from "~/components/models/editor/chip/chip";
import { buildApiLink } from "~/constants";
import { getAccessTokenAndPayload } from "~/utils/session.server";

export const loader: LoaderFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);

  const modelsResponse = await fetch(
    buildApiLink(`/models/${params.projectId}`),
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  const models = await modelsResponse.json();

  // if (!isEmpty(models)) {
  //   throw redirect(`/models/${models[0].physical_name}`);
  // }

  // return models;
  return [{ id: 1, logical_name: "test", physical_name: "test" }];
};

export default function Models() {
  const models =
    useLoaderData<
      { id: number; logical_name: string; physical_name: string }[]
    >();

  return (
    <div className="flex flex-row w-full h-full">
      <div className="h-full px-4 pt-6 border-r border-r-gray-94 w-80">
        <h3 className="text-2xl font-semibold leading-none text-black">
          Editor
        </h3>
        <div className="h-3" />
        <EditorChip />
      </div>
      {/* <Outlet /> */}
    </div>
  );
}
