import type { LoaderFunction, MetaFunction } from "@remix-run/node";
import { json } from "@remix-run/node";
import { Outlet, useLoaderData } from "@remix-run/react";
import Statusbar from "~/components/layout/statusbar";
import TeamDialog from "~/components/projects/team.dialog";
import type { UserType } from "~/interfaces/common";
import { ProjectType } from "~/interfaces/projects.type";
import { getProjects } from "~/services/projects.service";
import { getUser } from "~/services/user";
import { getAccessTokenAndPayload } from "~/utils/session.server";

type LoaderDataType = {
  user: UserType;
  projects: Array<ProjectType>;
  url: string;
};

export const meta: MetaFunction = () => [
  {
    title: "Projects | Chow",
  },
];

export const loader: LoaderFunction = async ({ request }) => {
  const { accessToken, payload } = await getAccessTokenAndPayload(request);
  const user = await getUser(parseInt(payload.sub!), accessToken);
  const projects = await getProjects(accessToken);

  return json<LoaderDataType>({
    user,
    projects,
    url: new URL(request.url).pathname,
  });
};

export default function Index() {
  const { user, projects } = useLoaderData<LoaderDataType>();

  return (
    <div className="flex flex-col w-screen h-full overflow-x-hidden">
      <div>
        <Statusbar user={user} projects={projects} />
      </div>
      <div className="flex-grow">
        <Outlet />
      </div>

      <TeamDialog />
    </div>
  );
}
