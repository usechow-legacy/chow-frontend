import { Pencil1Icon } from "@radix-ui/react-icons";
import { LoaderFunction, json } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { Heading, Muted } from "~/components/typography";
import { Button } from "~/components/ui/button";
import { Separator } from "~/components/ui/separator";
import { ProjectType } from "~/interfaces/projects.type";
import { getProjectByPhysicalName } from "~/services/projects.service";
import { getAccessTokenAndPayload } from "~/utils/session.server";

type Loader = {
  project: ProjectType;
};

export const loader: LoaderFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const project = await getProjectByPhysicalName(accessToken, params.projectSlug!);

  return json<Loader>({
    project,
  });
};

export default function ProjectSettings() {
  const { project } = useLoaderData<Loader>();

  return (
    <div className="w-full">
      <div className="flex flex-row items-center justify-between px-4 py-4">
        <div className="flex flex-row items-center space-x-4">
          <img className="object-contain w-32 aspect-video" src={project.logo.path} alt={project.logo.name} />

          <div className="flex flex-col">
            <Heading>{project.logicalName}</Heading>
            <Muted>#{project.physicalName}</Muted>
          </div>
        </div>

        <Button variant="outline" className="flex space-x-2 flec-row">
          <Pencil1Icon className="w-3 h-3" />
          <span>Edit Project</span>
        </Button>
      </div>

      <Separator />
    </div>
  );
}
