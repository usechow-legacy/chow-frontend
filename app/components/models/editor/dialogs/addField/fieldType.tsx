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
      className="flex flex-col justify-center items-center h-24 w-64 border border-gray-84 rounded-2xl"
      onClick={() => onClick(id)}
    >
      <div>{getFieldType(id).icon}</div>
      <div className="h-1" />
      <div className="text-sm" />
      {getFieldType(id).label}
    </div>
  );
}
