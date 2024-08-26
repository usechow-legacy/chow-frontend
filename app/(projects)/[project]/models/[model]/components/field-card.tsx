"use client";

import { Model } from "@/lib/entities/model.entity";
import { fieldData } from "@/lib/enums/field-type.enum";
import AddField from "./add-field";

export default function FieldCard({ models }: { models: Array<Model> }) {
  return (
    <div className="grid w-full grid-cols-2 gap-4 p-4 py-6">
      {Object.values(fieldData).map((value) => (
        <AddField key={value.id} type={value.id} models={models}>
          <div className="flex items-center w-full p-2 space-x-3 transition-colors border border-gray-200 rounded-lg hover:border-gray-900">
            <div className="flex items-center justify-center rounded-lg size-10 bg-gray-50">
              {value.getIcon("size-4 text-gray-900")}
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
