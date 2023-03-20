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
      className={`cursor-pointer flex flex-col justify-center items-center h-24 w-64 border border-gray-84 rounded-2xl ${
        selected === id &&
        "border-primary bg-primary bg-opacity-5 transition-colors"
      }`}
      onClick={() => onClick(id)}
    >
      <div>{getFieldType({ type: id, size: 24 }).icon}</div>
      <div className="h-1" />
      <div className="text-sm" />
      {getFieldType({ type: id }).label}
    </div>
  );
}
