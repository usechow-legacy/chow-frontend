import type { LoaderFunction } from "@remix-run/node";
import { NavLink, Outlet, useLoaderData } from "@remix-run/react";
import { generateApiLink } from "~/constants";
import { requireUserTokenAndPayload } from "~/utils/session.server";

export const loader: LoaderFunction = async ({ request, params }) => {
  const { token } = await requireUserTokenAndPayload(request);

  const modelsResponse = await fetch(
    generateApiLink(`/models/${params.projectId}`),
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const models = await modelsResponse.json();

  return models;
};

export default function Models() {
  const models =
    useLoaderData<
      { id: number; logical_name: string; physical_name: string }[]
    >();

  return (
    <div className="flex flex-row w-full h-full">
      <div className="h-full border-r w-60">
        <div className="flex flex-col px-4 py-4 space-y-4">
          <h1 className="text-2xl font-bold">Modelli</h1>
          <div className="space-y-2">
            {models.map(({ id, logical_name, physical_name }) => (
              <NavLink key={id} to={`${physical_name}`}>
                <p>{logical_name}</p>
              </NavLink>
            ))}
          </div>
        </div>
      </div>

      <Outlet />
    </div>
  );
}
