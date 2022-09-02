import type { LoaderFunction, MetaFunction } from "@remix-run/node";
import { json } from "@remix-run/node";
import { Link, useLoaderData } from "@remix-run/react";
import { Navbar } from "~/components/layout";
import { buildApiLink } from "~/constants";
import type { User } from "~/interfaces/common";
import type { Project } from "~/interfaces/projects/project";
import { getAccessTokenAndPayload } from "~/utils/session.server";

type LoaderData = {
  user: User;
  projects: Array<{
    id: string;
    logicalName: string;
    physicalName: string;
    admins: Array<{
      id: string;
      url: string;
    }>;
  }>;
};

export const meta: MetaFunction = () => ({
  title: "Projects | Chow",
});

export const loader: LoaderFunction = async ({ request }) => {
  const { accessToken, payload } = await getAccessTokenAndPayload(request);

  const userResponse = await fetch(buildApiLink(`/admins/${payload.sub}`), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
  const user = await userResponse.json();

  const response = await fetch(
    buildApiLink(`/admins/${payload.sub}/projects`),
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );
  const projects: Project[] = await response.json();

  return { user, projects };
};

export default function Index() {
  const { user, projects } = useLoaderData<LoaderData>();
  console.log(projects);

  return (
    <div>
      <Navbar user={user} />
      <div className="px-4 py-4 space-y-4">
        <div className="flex flex-row items-center justify-between">
          <h1 className="font-semibold">I tuoi progetti</h1>
          <PrimaryButton onClick={() => console.log("Clicked")}>
            Crea un progetto
          </PrimaryButton>
        </div>

        {/* <div className="grid grid-cols-4 gap-4">
          {projects.map(({ id, logical_name }) => (
            <div key={id} className="border">
              <Link to={`/projects/${id}`}>
                <div className="flex flex-row items-center justify-center py-8 transition hover:bg-gray-50">
                  {logical_name}
                </div>
              </Link>
            </div>
          ))}
        </div> */}

        <div className="grid grid-cols-4 gap-4">
          {projects.map(({ id, logicalName, physicalName, admins }) => (
            <div key={id} className="px-4 py-4 space-y-6 shadow-md">
              <div>
                <div className="flex flex-row items-end space-x-4">
                  <h3 className="font-semibold">{logicalName}</h3>
                  <h4 className="text-sm uppercase text-neutral-400">
                    #{physicalName}
                  </h4>
                </div>
              </div>

              <div className="flex flex-row -space-x-2">
                {admins.map(({ id, url }) => (
                  <div
                    key={id}
                    className="w-10 h-10 overflow-hidden rounded-full"
                  >
                    <img src={url} alt={id} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
