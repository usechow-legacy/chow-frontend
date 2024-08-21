import { StackIcon } from "@radix-ui/react-icons";
import AddModel from "./components/add-model";
import { getSections } from "@/actions/sections.actions";

export default async function Page({ params }: { params: { project: string } }) {
  const sections = await getSections(params.project);

  if (!sections.success || !sections.data) {
    throw new Error("Failed to fetch sections data, add error handlers here");
  }

  return (
    <div className="flex flex-col items-center justify-center w-full h-full space-y-4">
      <div className="p-3 border border-gray-200 rounded-lg">
        <StackIcon className="text-gray-600 size-8" />
      </div>

      <div className="flex flex-col items-center justify-center space-y-1">
        <h2 className="font-medium">No model selected</h2>
        <p className="text-sm text-center text-gray-700">
          Select a model from the sidebar or <br /> create a new one by{" "}
          <AddModel sections={sections.data}>
            <span className="underline transition-colors cursor-pointer hover:text-gray-900">clicking here</span>
          </AddModel>
          .
        </p>
      </div>
    </div>
  );
}
