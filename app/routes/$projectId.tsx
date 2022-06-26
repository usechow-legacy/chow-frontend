import type { LoaderFunction } from "@remix-run/node";
import type { Project as ProjectType } from "../interfaces/projects/project";
import { generateApiLink } from "~/constants";
import { requireUserToken } from "~/utils/session.server";
import { useLoaderData } from "@remix-run/react";

export const loader: LoaderFunction = async ({ request, params }) => {
  const token = await requireUserToken(request);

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

  return project;
};

export default function Project() {
  const project = useLoaderData<ProjectType>();
  console.log({ project });

  return <div>Project</div>;
}
