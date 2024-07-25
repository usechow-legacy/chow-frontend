import { getSections } from "@/actions/sections.actions";
import ModelTabs from "@/app/(projects)/[project]/models/components/tabs";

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
    <div className="pt-4 px-4 border-r border-muted flex flex-col space-y-2">
      <h2 className="font-medium">Models</h2>

      <ModelTabs />

      <div>{sections.data[0].physicalName}</div>
    </div>
  );
}
