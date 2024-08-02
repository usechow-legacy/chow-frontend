"use client";

import { fieldData } from "@/lib/enums/field-type.enum";
import AddField from "./add-field";

export default function FieldCard() {
  return (
    <div className="grid w-full grid-cols-2 p-4 py-6 gap-x-2 gap-y-4">
      {Object.values(fieldData).map((value) => (
        <AddField key={value.id} field={value}>
          <div className="flex items-center w-full p-3 space-x-3 transition-colors border border-gray-200 rounded-lg hover:border-gray-900">
            <div className="flex items-center justify-center rounded-lg size-10 bg-gray-50">
              {value.getIcon("size-4 text-gray-600")}
            </div>

            <div className="flex flex-col">
              <p className="text-sm font-medium">{value.label}</p>
              <p className="text-xs text-gray-500">Stores a single line of text</p>
            </div>
          </div>
        </AddField>
      ))}
    </div>
  );
}
