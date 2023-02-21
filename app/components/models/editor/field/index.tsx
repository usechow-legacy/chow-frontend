import { IoSettingsOutline } from "react-icons/io5";

type Props = {
  logicalName: string;
  physicalName: string;
  description: string;
  type: number;
};

export default function Field({
  logicalName,
  physicalName,
  description,
  type,
}: Props) {
  return (
    <div className="flex flex-row items-center justify-between w-full px-4 py-4 transition-colors rounded-lg cursor-pointer hover:bg-gray-94 hover:bg-opacity-50">
      <div className="flex flex-row w-2/6">
        <div className="flex items-center justify-center w-10 h-10 border-l-2 rounded bg-gray-94 border-primary">
          {getFieldType(type).icon}
        </div>
        <div className="w-4" />
        <div className="flex flex-row items-center">
          <div className="flex flex-row items-baseline space-x-2">
            <h2 className="text-black">{logicalName}</h2>
            <h4 className="text-sm text-gray-84">{`#${physicalName}`}</h4>
          </div>
        </div>
      </div>

      <div className="w-1/6">
        <p className="inline-block px-2 py-1 text-xs text-black rounded bg-gray-94">
          {getFieldType(type).label}
        </p>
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

const getFieldType = (type: number) => {
  switch (type) {
    case 0:
      return { id: 0, label: "Testo", icon: "T" };
    case 1:
      return { id: 1, label: "Testo formattato", icon: "TF" };
    case 2:
      return { id: 2, label: "Email", icon: "@" };
    case 3:
      return { id: 3, label: "Password", icon: "P" };
    case 4:
      return { id: 0, label: "Numero", icon: "9" };
    case 5:
      return { id: 0, label: "Media", icon: "M" };
    case 6:
      return { id: 6, label: "Relazione", icon: "R" };

    default:
      return { id: -1, label: "Field type not found", icon: "?" };
  }
};
