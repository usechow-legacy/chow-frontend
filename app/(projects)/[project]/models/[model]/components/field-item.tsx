import { Field } from "@/lib/entities/field.entity";
import { fieldData, FieldType } from "@/lib/enums/field-type.enum";
import UpdateFieldDialog from "./update-field-dialog";

export default function FieldItem({ field }: { field: Field }) {
  return (
    <UpdateFieldDialog key={field.physicalName} type={field.type} field={field}>
      <div className="flex flex-row items-center justify-between w-full p-1 transition-colors rounded-md cursor-pointer hover:bg-gray-50">
        <div className="flex flex-row items-center space-x-4">
          <div className="flex items-center justify-center rounded-md size-10 bg-gray-50">
            {fieldData[field.type === FieldType.DECIMAL_NUMBER ? FieldType.NUMBER : field.type].getIcon("size-4")}
          </div>

          <div>
            <div className="flex flex-row items-baseline space-x-1">
              <h2 className="text-sm font-medium">{field.logicalName}</h2>
              <p className="text-sm text-gray-500">#{field.physicalName}</p>
            </div>
            <p className="text-sm text-gray-700">{field.description}</p>
          </div>
        </div>

        <span className="px-2 py-0.5 text-xs bg-gray-50 rounded-sm">
          {fieldData[field.type === FieldType.DECIMAL_NUMBER ? FieldType.NUMBER : field.type].label}
        </span>
      </div>
    </UpdateFieldDialog>
  );
}
