import { getSections } from "@/actions/sections.actions";
import ModelItem from "@/app/(projects)/[project]/models/components/model-item";
import { Input } from "@/components/ui/input";
import Action from "@/lib/actions";
import { MagnifyingGlassIcon, PlusIcon, TrashIcon } from "@radix-ui/react-icons";
import Editor from "../[model]/components/editor";
import SectionName from "./section-name";
import DeleteSectionAlert from "./delete-section-alert";
import AddModel from "./add-model";

export default async function Sidebar({ project }: { project: string }) {
  const sections = await getSections(project);

  if (!sections.success || !sections.data) {
    return (
      <div className="w-full h-full flex flex-row items-center justify-center">
        Error occured loading models, try again later.
      </div>
    );
  }

  return (
    <div className="pt-4 px-4 border-r border-gray-200 flex flex-col space-y-6">
      <div className="flex flex-col space-y-2">
        <div className="flex flex-row space-x-2 h-8 items-center justify-between">
          <h2 className="font-medium">Models</h2>

          <AddModel sections={sections.data} />
          {/* <Editor action={Action.ADD_MODEL} sections={sections.data}>
            <div className="flex flex-row space-x-1 justify-center items-center text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded py-1 px-1.5 cursor-pointer transition-colors">
              <PlusIcon className="size-3.5" />
              <p className="text-xs">New Model</p>
            </div>
          </Editor> */}
        </div>
        <div className="relative">
          <MagnifyingGlassIcon className="absolute top-2 left-2 text-gray-500" />
          <Input className="px-7 h-8 text-sm w-64" placeholder="Search models" />
        </div>
      </div>

      <div className="flex flex-col space-y-4">
        {sections.data.map((section) => (
          <div key={section.id} className="text-gray-700 space-y-2 flex flex-col group">
            <div className="flex flex-row items-center justify-between">
              <SectionName section={section} />
              <DeleteSectionAlert id={section.id} />
            </div>

            {section && section.content ? (
              section.content.map((model) => <ModelItem key={model.physicalName} item={model} />)
            ) : (
              <p className="text-xs text-gray-500 py-1 flex flex-col items-center justify-center w-full rounded font-medium">
                Empty Section
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
