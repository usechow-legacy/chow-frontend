import { getSections } from "@/actions/sections.actions";
import ModelTabs from "@/app/(projects)/[project]/models/components/tabs";
import ModelItem from "./model-item";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { PlusIcon } from "@radix-ui/react-icons";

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
    <div className="pt-4 px-4 border-r border-muted flex flex-col space-y-4">
      <div className="flex flex-col space-y-2 pb-1">
        <h2 className="font-medium">Models</h2>
        <ModelTabs />
      </div>

      <Separator />

      <div>
        {sections.data.map((section) => (
          <div key={section.id}>
            <h2 className="font-medium text-sm uppercase">{section.logicalName}</h2>

            {section.content.map((model) => (
              <ModelItem key={model.physicalName} item={model} />
            ))}
          </div>
        ))}
      </div>

      <Button size="sm" variant="ghost" className="space-x-1">
        <PlusIcon className="size-3" />
        <span>Add model</span>
      </Button>
    </div>
  );
}
