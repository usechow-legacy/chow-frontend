import { getModels } from "@/actions/models.actions";
import { getSections } from "@/actions/sections.actions";
import ModelItem from "@/app/(projects)/[project]/models/components/model-item";
import { Section } from "@/lib/entities/section.entity";
import AddModel from "./add-model";
import DeleteSectionAlert from "./delete-section-alert";
import SearchModels from "./search-models";
import SectionName from "./section-name";
import { PlusIcon } from "@radix-ui/react-icons";

export default async function Sidebar({ project }: { project: string }) {
  const sections = await getSections(project);
  const models = await getModels(project);

  if (!models.success || !models.data) {
    return (
      <div className="flex flex-row items-center justify-center w-full h-full">
        Error occured loading models, try again later.
      </div>
    );
  }

  if (!sections.success || !sections.data) {
    return (
      <div className="flex flex-row items-center justify-center w-full h-full">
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
    <div className="flex flex-col px-4 pt-4 space-y-6 border-r border-gray-200">
      <div className="flex flex-col space-y-2">
        <div className="flex flex-row items-center justify-between h-8 space-x-2">
          <h2 className="font-medium">Models</h2>

          <AddModel sections={sections.data}>
            <div className="flex flex-row space-x-1 justify-center items-center text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded py-1 px-1.5 cursor-pointer transition-colors">
              <PlusIcon className="size-3.5" />
              <p className="text-xs">New Model</p>
            </div>
          </AddModel>
        </div>
        <SearchModels models={models.data} />
      </div>

      <div className="flex flex-col space-y-4">
        {formattedSections.length > 0 ? (
          formattedSections.map((section) => (
            <div key={section.id} className="flex flex-col space-y-2 text-gray-700 group">
              <div className="flex flex-row items-center justify-between">
                <SectionName section={section} />
                {section.id !== 0 && <DeleteSectionAlert id={section.id} />}
              </div>

              {section && section.models ? (
                section.models.map((model) => <ModelItem key={model.physicalName} item={model} />)
              ) : (
                <p className="flex flex-col items-center justify-center w-full py-1 text-xs font-medium text-gray-500 rounded">
                  Empty Section
                </p>
              )}
            </div>
          ))
        ) : (
          <p className="flex flex-col items-center justify-center w-full py-1 text-xs font-medium text-gray-500 rounded">
            No models found
          </p>
        )}
      </div>
    </div>
  );
}
