import { getSections } from "@/actions/sections.actions";
import ModelItem from "@/app/(projects)/[project]/models/components/model-item";
import { Input } from "@/components/ui/input";
import { MagnifyingGlassIcon } from "@radix-ui/react-icons";
import SectionName from "./section-name";
import DeleteSectionAlert from "./delete-section-alert";
import AddModel from "./add-model";
import { getModels } from "@/actions/models.actions";
import { Section } from "@/lib/entities/section.entity";

export default async function Sidebar({ project }: { project: string }) {
  const sections = await getSections(project);
  const models = await getModels(project);

  if (!models.success || !models.data) {
    return (
      <div className="w-full h-full flex flex-row items-center justify-center">
        Error occured loading models, try again later.
      </div>
    );
  }

  if (!sections.success || !sections.data) {
    return (
      <div className="w-full h-full flex flex-row items-center justify-center">
        Error occured loading models, try again later.
      </div>
    );
  }

  const grouped = Object.groupBy(models.data, (item) => (!!item.sectionId ? item.sectionId : "no-section"));
  const formattedSections: Array<Section> = [];

  if (grouped["no-section"]) {
    formattedSections.push({
      id: 0,
      logicalName: "No Section",
      physicalName: "no-section",
      models: grouped["no-section"] || [],
      sectionFor: "models",
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }
  delete grouped["no-section"];

  sections.data.forEach((section) => {
    formattedSections.push({ ...section, models: grouped[section.id] || [] });
  });

  return (
    <div className="pt-4 px-4 border-r border-gray-200 flex flex-col space-y-6">
      <div className="flex flex-col space-y-2">
        <div className="flex flex-row space-x-2 h-8 items-center justify-between">
          <h2 className="font-medium">Models</h2>

          <AddModel sections={sections.data} />
        </div>
        <div className="relative">
          <MagnifyingGlassIcon className="absolute top-2 left-2 text-gray-500" />
          <Input className="px-7 h-8 text-sm w-64" placeholder="Search models" />
        </div>
      </div>

      <div className="flex flex-col space-y-4">
        {formattedSections.map((section) => (
          <div key={section.id} className="text-gray-700 space-y-2 flex flex-col group">
            <div className="flex flex-row items-center justify-between">
              <SectionName section={section} />
              <DeleteSectionAlert id={section.id} />
            </div>

            {section && section.models ? (
              section.models.map((model) => <ModelItem key={model.physicalName} item={model} />)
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
