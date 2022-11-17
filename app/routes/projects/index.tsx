import type { LoaderFunction, MetaFunction } from "@remix-run/node";
import { useLoaderData, useNavigate } from "@remix-run/react";
import ProjectCard from "~/components/projects/projectCard";
import PrimaryButton from "~/components/ui/primaryButton";
import { buildApiLink, routes } from "~/constants";
import type { Project } from "~/interfaces/projects/project";
import { getAccessTokenAndPayload } from "~/utils/session.server";

type LoaderDataType = {
  projects: Array<{
    id: string;
    logicalName: string;
    physicalName: string;
    admins: Array<{
      id: string;
      firstname: string;
      lastname: string;
      propic: string;
    }>;
  }>;
};

export const meta: MetaFunction = () => ({
  title: "Projects | Chow",
});

export const loader: LoaderFunction = async ({ request }) => {
  const { accessToken, payload } = await getAccessTokenAndPayload(request);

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

  return { projects };
};

export default function Index() {
  const { projects } = useLoaderData<LoaderDataType>();
  const navigate = useNavigate();

  return (
    <div className="py-4 mx-4 space-y-4">
      <div className="flex flex-row items-center justify-between">
        <h1 className="font-semibold">I tuoi progetti</h1>
        <PrimaryButton onClick={() => navigate(routes.projects.new.info)}>
          Crea un progetto
        </PrimaryButton>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <ProjectCard
          project={{
            id: "1",
            logicalName: "Huawei",
            physicalName: "huawei",
            admins: [],
          }}
        />
        <ProjectCard
          project={{
            id: "1",
            logicalName: "Huawei",
            physicalName: "huawei",
            admins: [],
          }}
        />
        <ProjectCard
          project={{
            id: "1",
            logicalName: "Huawei",
            physicalName: "huawei",
            admins: [],
          }}
        />
      </div>
    </div>
  );
}
