import { fieldData } from "@/lib/enums/field-type.enum";
import CreateFieldDialog from "./create-field-dialog";

export default function FieldCards() {
  return (
    <div className="grid w-full grid-cols-2 gap-2 p-4">
      {Object.values(fieldData).map((value) => (
        <CreateFieldDialog key={value.id} type={value.id}>
          <div className="flex items-center w-full text-dark-gray p-2 space-x-3 transition-colors border border-tertiary rounded-md hover:bg-secondary group">
            <div className="flex items-center justify-center rounded-lg size-10">
              {value.getIcon("size-4 group-hover:text-white")}
            </div>

            <div className="flex flex-col">
              <p className="text-sm font-medium group-hover:text-white">{value.label}</p>
              <p className="text-xs">{value.description}</p>
            </div>
          </div>
        </CreateFieldDialog>
      ))}
    </div>
  );
}
