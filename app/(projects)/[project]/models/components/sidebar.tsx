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
      logicalName: "No section",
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
    <div className="flex flex-col px-4 pt-4 space-y-6 border-r border-r-tertiary">
      <div className="flex flex-col space-y-2">
        <div className="flex flex-row items-center justify-between h-8 space-x-2">
          <h2 className="font-medium">Models</h2>

          <AddModel sections={sections.data}>
            <PlusIcon className="text-dark-gray hover:text-white size-4" />
          </AddModel>
        </div>

        <SearchModels models={models.data} />
      </div>

      <div className="flex flex-col space-y-4">
        {formattedSections.length > 0 ? (
          formattedSections.map((section) => (
            <div key={section.id} className="flex flex-col text-dark-gray group">
              <div className="flex flex-row items-center justify-between">
                <SectionName section={section} />
                {section.id !== 0 && <DeleteSectionAlert id={section.id} />}
              </div>

              <div className="-mx-4">
                {section && section.models ? (
                  section.models.map((model) => <ModelItem key={model.physicalName} item={model} />)
                ) : (
                  <p className="flex flex-col items-center justify-center w-full py-1 text-xs font-medium text-dark-gray rounded">
                    Empty Section
                  </p>
                )}
              </div>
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
