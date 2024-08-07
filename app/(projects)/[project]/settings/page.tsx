import { getProject } from "@/actions/projects.actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import ProjectName from "./components/project-name";

export default async function Page({ params }: { params: { project: string } }) {
  const project = await getProject(params.project);

  if (!project || !project.success || !project.data) {
    return <div>Error loading project.</div>;
  }

  return (
    <div className="flex flex-col w-full h-full">
      <div className="flex flex-row items-center justify-between p-4 border-b border-b-gray-200">
        <div className="flex flex-row items-baseline space-x-1.5">
          <h2 className="font-medium cursor-pointer select-none">Project Settings</h2>
        </div>

        <div className="flex flex-row space-x-2">
          <Button size="sm">Upgrade</Button>
        </div>
      </div>

      {/* LOGO */}
      <div className="w-full">
        <div className="grid grid-cols-[512px_1fr] px-4 py-8 border-b border-b-gray-200">
          <div className="">
            <h2 className="font-medium">Project Logo</h2>
            <p className="text-sm text-gray-700">Update or remove your projects logo.</p>
          </div>

          <div className="flex flex-col w-min space-y-2">
            <div className="w-64 aspect-video relative bg-gray-50 rounded-lg">
              <Image src={project.data.logo.path} alt={project.data.logicalName} fill className="object-contain p-4" />
            </div>

            <div className="flex flex-row items-center justify-end">
              <Button variant="ghost" size="sm">
                Remove
              </Button>

              <Button variant="ghost" size="sm" className="text-primary-600 hover:text-primary-600 hover:bg-primary-50">
                Update
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* INFO */}
      <div className="w-full">
        <div className="grid grid-cols-[512px_1fr] px-4 py-8 border-b border-b-gray-200 items-center">
          <div className="">
            <h2 className="font-medium">Project Name</h2>
            <p className="text-sm text-gray-700">Update the project display name.</p>
          </div>

          <div className="flex flex-col w-min">
            <ProjectName name={project.data.logicalName} />
            <p className="text-sm text-gray-700">#{project.data.physicalName}</p>
          </div>
        </div>
      </div>

      {/* API KEYS */}
      <div className="w-full">
        <div className="grid grid-cols-[512px_1fr] px-4 py-8 border-b border-b-gray-200">
          <div className="">
            <h2 className="font-medium">API Keys</h2>
            <p className="text-sm text-gray-700">Manage your project&apos;s API Keys.</p>
          </div>

          <div className="flex flex-col w-min space-y-2">
            <div className="w-64 aspect-video relative bg-gray-50 rounded-lg">
              <Image src={project.data.logo.path} alt={project.data.logicalName} fill className="object-contain p-4" />
            </div>

            <div className="flex flex-row items-center justify-end">
              <Button variant="ghost" size="sm">
                Remove
              </Button>

              <Button variant="ghost" size="sm" className="text-primary-600 hover:text-primary-600 hover:bg-primary-50">
                Update
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
