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
    <div className="flex flex-row items-center justify-between w-full px-4 py-4 transition-all rounded-lg cursor-pointer hover:bg-gray-94 hover:bg-opacity-50">
      <div className="flex flex-row w-1/2">
        <div className="w-12 h-12 rounded bg-gray-94" />
        <div className="w-4" />
        <div className="flex flex-col justify-between">
          <h2 className="font-medium">{logicalName}</h2>
          <h4 className="text-gray-84">{`#${physicalName}`}</h4>
        </div>
      </div>

      <div className="w-1/2">
        <p className="text-left text-black text-opacity-70">{description}</p>
      </div>

      <div>
        <IoSettingsOutline />
      </div>
    </div>
  );
}
