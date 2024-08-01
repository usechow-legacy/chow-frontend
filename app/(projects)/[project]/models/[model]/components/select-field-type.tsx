import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { fieldData } from "@/lib/enums/field-type.enum";
import { MixIcon, PlusIcon } from "@radix-ui/react-icons";

export default function SelectFieldType() {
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
            <DialogDescription>Select the type of the new field</DialogDescription>
          </div>
        </DialogHeader>

        <div className="p-4 gap-x-2 gap-y-4 grid grid-cols-2 w-full">
          {Object.values(fieldData).map((value) => (
            <div key={value.id} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg w-full">
              <div className="size-10 bg-gray-50 flex items-center justify-center rounded-lg">
                {value.getIcon("size-4 text-gray-600")}
              </div>

              <div className="flex flex-col">
                <p className="text-sm font-medium">{value.label}</p>
                <p className="text-xs text-gray-500">Stores a single line of text</p>
              </div>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
