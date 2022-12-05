import { IoSettingsOutline } from "react-icons/io5";

type Props = {
  logicalName: string;
  physicalName: string;
  description: string;
};

export default function Field({
  logicalName,
  physicalName,
  description,
}: Props) {
  return (
    <div className="flex flex-row items-center justify-between w-full px-4 py-4 transition-colors rounded-lg cursor-pointer hover:bg-gray-94 hover:bg-opacity-50">
      <div className="flex flex-row w-2/6">
        <div className="w-10 h-10 border-l-2 rounded bg-gray-94 border-primary" />
        <div className="w-4" />
        <div className="flex flex-row items-center">
          <div className="flex flex-row items-baseline space-x-2">
            <h2 className="text-black">{logicalName}</h2>
            <h4 className="text-sm text-gray-84">{`#${physicalName}`}</h4>
          </div>
        </div>
      </div>

      <div className="w-1/6">
        <div className="w-min">
          <p className="px-2 py-1 text-xs text-black rounded bg-gray-94">
            testo
          </p>
        </div>
      </div>

      <div className="w-3/6">
        <p className="text-left text-black text-opacity-70">{description}</p>
      </div>

      <div>
        <IoSettingsOutline />
      </div>
    </div>
  );
}
