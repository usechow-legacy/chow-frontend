import type { LoaderFunction, MetaFunction } from "@remix-run/node";
import { json } from "@remix-run/node";
import { useLoaderData, useNavigate } from "@remix-run/react";
import ProjectCard from "~/components/projects/projectCard";
import PrimaryButton from "~/components/ui/primaryButton";
import type { ProjectType } from "~/interfaces/projects.type";
import { getProjects } from "~/services/projects";
import { getAccessTokenAndPayload } from "~/utils/session.server";

type LoaderDataType = {
  projects: ProjectType[];
};

export const meta: MetaFunction = () => ({
  title: "Projects | Chow",
});

export const loader: LoaderFunction = async ({ request }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const projects = await getProjects(accessToken);

  return json<LoaderDataType>({ projects });
};

export default function Index() {
  const { projects } = useLoaderData<LoaderDataType>();
  const navigate = useNavigate();

  return (
    <div className="py-4 space-y-4">
      <div className="flex flex-row items-center justify-between">
        <h1 className="font-semibold">I tuoi progetti</h1>
        <PrimaryButton onClick={() => navigate("/projects/new")}>
          Crea un progetto
        </PrimaryButton>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
        {/* <ProjectCard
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
        /> */}
      </div>
    </div>
  );
}
