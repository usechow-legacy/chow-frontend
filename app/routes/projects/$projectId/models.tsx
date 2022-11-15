import type { LoaderFunction } from "@remix-run/node";
import { NavLink, Outlet, useLoaderData } from "@remix-run/react";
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
      {/* <div className="h-full border-r w-80">
        <div className="flex flex-col px-4 py-4 space-y-4">
          <h1 className="px-4 text-2xl font-bold">Modelli</h1>
          <div className="flex flex-col space-y-2">
            {models.map(({ id, logical_name, physical_name }) => (
              <NavLink
                key={id}
                prefetch="render"
                to={`${physical_name}`}
                className={({ isActive }: { isActive: boolean }) => `
                  px-4 py-2 rounded-lg hover:bg-neutral-100 transition ${
                    isActive ? "bg-neutral-100" : ""
                  }
                `}
              >
                <span>{logical_name}</span>
              </NavLink>
            ))}
          </div>
        </div>
      </div>

      <Outlet /> */}
    </div>
  );
}
