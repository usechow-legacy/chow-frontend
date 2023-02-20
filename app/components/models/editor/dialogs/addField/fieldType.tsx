import React from "react";

type Props = {
  id: number;
  label: string;
  selected: number;
  onClick: (id: number) => void;
};

export default function FieldType({ id, label, selected, onClick }: Props) {
  return (
    <div
      key={id}
      className={`flex flex-row items-center w-64 rounded hover:bg-gray-94 cursor-pointer ${
        selected === id && "bg-gray-94"
      }`}
      onClick={() => onClick(id)}
    >
      <div className="w-10 h-10 border-l-2 rounded bg-gray-94 border-primary" />
      <div className="w-4" />
      {label}
    </div>
  );
}
