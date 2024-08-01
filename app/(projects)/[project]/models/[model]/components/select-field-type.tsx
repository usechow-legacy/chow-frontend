import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { MixIcon, PlusIcon } from "@radix-ui/react-icons";
import FieldCard from "./field-card";
import { getModelByPhysicalName } from "@/actions/models.actions";

export default async function SelectFieldType() {
  const response = await getModelByPhysicalName("acme_project", "articles");
  console.log(response);

  return (
    <Dialog>
      <DialogTrigger className="flex flex-row space-x-1 justify-center items-center text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded py-1 px-1.5 cursor-pointer transition-colors">
        <PlusIcon className="size-3.5" />
        <p className="text-xs">New Field</p>
      </DialogTrigger>

      <DialogContent className="max-w-xl">
        <DialogHeader className="flex flex-row p-4 items-center space-x-4 border-b border-b-gray-200">
          <div className="size-9 flex items-center justify-center border border-gray-300 shadow-sm rounded-md">
            <MixIcon className="size-5" />
          </div>

          <div>
            <DialogTitle>Select field type</DialogTitle>
            <DialogDescription className="text-xs">Select the type of the new field</DialogDescription>
          </div>
        </DialogHeader>

        <FieldCard />
      </DialogContent>
    </Dialog>
  );
}
