import type { LoaderFunction } from "@remix-run/node";
import jwt_decode from "jwt-decode";
import { requireUserToken } from "~/utils/session.server";
import constants from "~/constants";
import type CustomJwtPayload from "~/interfaces/common/jwtPayload";
import { useLoaderData } from "@remix-run/react";
import Projects from "./projects";
import type { Project } from "~/interfaces/projects/project";

export const loader: LoaderFunction = async ({ request }) => {
  const token = await requireUserToken(request);
  const data = jwt_decode<CustomJwtPayload>(token);

  const response = await fetch(
    constants.generateApiLink(`/admins/${data.sub}/projects`),
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  const projects: Project[] = await response.json();

  return projects;
};

export default function Index() {
  const projects = useLoaderData<Project[]>();

  return (
    <div>
      <Projects projects={projects} />
    </div>
  );
}
