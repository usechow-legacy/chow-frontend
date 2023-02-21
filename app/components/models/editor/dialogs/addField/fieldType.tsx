import React from "react";

type Props = {
  id: number;
  label: string;
  icon: string;
  selected: number;
  onClick: (id: number) => void;
};

export default function FieldType({
  id,
  label,
  icon,
  selected,
  onClick,
}: Props) {
  return (
    <div
      key={id}
      className={`py-2 px-3 flex flex-row items-center w-80 rounded hover:bg-gray-94 cursor-pointer ${
        selected === id && "bg-gray-94"
      }`}
      onClick={() => onClick(id)}
    >
      <div className="flex items-center justify-center w-10 h-10 border-l-2 rounded border-primary">
        {icon}
      </div>
      <div className="w-4" />
      {label}
    </div>
  );
}
