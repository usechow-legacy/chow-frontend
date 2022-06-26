import type { LoaderFunction, MetaFunction } from "@remix-run/node";
import type { Project as ProjectType } from "../../interfaces/projects/project";
import { generateApiLink } from "~/constants";
import { requireUserTokenAndPayload } from "~/utils/session.server";
import { Outlet, useLoaderData } from "@remix-run/react";
import { Navbar, Sidebar } from "~/components/layout";
import type { User } from "~/interfaces/common";

type LoaderData = {
  user: User;
  project: ProjectType;
};

export const meta: MetaFunction = () => ({
  title: "Project | Chow",
});

export const loader: LoaderFunction = async ({ request, params }) => {
  const { token, payload } = await requireUserTokenAndPayload(request);

  // Fetch user data
  const userResponse = await fetch(generateApiLink(`/admins/${payload.sub}`), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const user = await userResponse.json();

  // Fetch project data
  const response = await fetch(
    generateApiLink(`/projects/${params.projectId}`),
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  const project: ProjectType = await response.json();

  return { user, project };
};

export default function Project() {
  const { user, project } = useLoaderData<LoaderData>();

  return (
    <div className="flex flex-col h-full">
      <Navbar user={user} />
      <div className="flex flex-row w-full h-full">
        <Sidebar project={project} />

        <Outlet />
      </div>
    </div>
  );
}
