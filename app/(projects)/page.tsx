import { getProjects } from "@/actions/projects.actions";
import { Button } from "@/components/ui/button";
import ProjectCard from "./components/project-card";
import { PlusIcon } from "@radix-ui/react-icons";

export default async function Page() {
  const { success, data } = await getProjects();

  if (!success || !data) {
    return (
      <div className="w-full h-full flex flex-row items-center justify-center">
        Error occured loading projects, try again later.
      </div>
    );
  }

  return (
    <div className="p-4 space-y-2">
      <div className="flex flex-row justify-between items-center">
        <h2 className="font-medium">Your projects</h2>
        <Button size="sm" className="flex flex-row space-x-1">
          <PlusIcon /> <span>Create project</span>
        </Button>
      </div>

      <div className="grid grid-cols-4">
        {data.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
