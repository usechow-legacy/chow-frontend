import type { SetStateAction } from "react";
import dayjs from "dayjs";

type Props = {
  id: number;
  name: string;
  createdAt: Date;
  url: string;
  selected: number | undefined;
  setSelected: React.Dispatch<SetStateAction<number | undefined>>;
};

export default function Media({
  id,
  name,
  createdAt,
  url,
  selected,
  setSelected,
}: Props) {
  return (
    <div
      className={`w-64 flex flex-col space-y-2 rounded-lg border ${
        selected === id
          ? "bg-primary bg-opacity-25 border-primary h-min"
          : "border-white"
      }`}
      onClick={() => setSelected(id)}
    >
      <img
        src={url}
        alt={name}
        className="w-full rounded-lg aspect-video bg-gray-94 object-contain"
      />
      <div className="flex flex-col space-y-1 px-2 pb-2">
        <p className="text-sm whitespace-nowrap overflow-clip">{name}</p>
        <p className="text-xs font-medium text-black text-opacity-50">
          {dayjs(createdAt).format("DD MMM YYYY")}
        </p>
      </div>
    </div>
  );
}
