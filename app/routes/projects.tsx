import type { LoaderFunction } from "@remix-run/node";
import { Link, useLoaderData } from "@remix-run/react";
import jwt_decode from "jwt-decode";
import constants from "~/constants";
import type CustomJwtPayload from "~/interfaces/common/jwtPayload";
import type { Project } from "~/interfaces/projects/project";
import { requireUserToken } from "~/utils/session.server";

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

export default function Projects() {
  const projects = useLoaderData<Project[]>();

  return (
    <div>
      <h1 className="text-2xl font-bold">Your projects</h1>
      {projects.map(({ id, logical_name }) => (
        <div key={id}>
          <Link to={`/${id}`}>{logical_name}</Link>
        </div>
      ))}
    </div>
  );
}
