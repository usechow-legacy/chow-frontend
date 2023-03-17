import React from "react";
import { getFieldType } from "~/data/fields.data";

type Props = {
  id: number;
  selected: number;
  onClick: (id: number) => void;
};

export default function FieldType({ id, selected, onClick }: Props) {
  return (
    <div
      key={id}
      className={`py-2 px-3 flex flex-row items-center w-80 rounded hover:bg-gray-94 cursor-pointer ${
        selected === id && "bg-gray-94"
      }`}
      onClick={() => onClick(id)}
    >
      <div className="flex items-center justify-center w-10 h-10 border-l-2 rounded border-primary">
        {getFieldType(id).icon}
      </div>
      <div className="w-4" />
      {getFieldType(id).label}
    </div>
  );
}
