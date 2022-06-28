import type { FieldType } from "~/interfaces/models/modelField";

type Props = {
  field: FieldType;
};

export default function ModelField({ field }: Props) {
  return (
    // <div className="flex flex-row items-center justify-between w-full py-4">
    //   <div className="flex flex-row items-center space-x-4">
    //     {/* <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-dark">
    //       <span className="font-bold text-white">T</span>
    //     </div> */}
    //     <div className="flex flex-row items-baseline space-x-2">
    //       <h3 className="text-lg font-semibold text-dark">{field.logicName}</h3>
    //       <span className="font-semibold text-gray-500">{`#${field.physicName}`}</span>
    //     </div>
    //   </div>
    //   <div className="flex flex-row space-x-2">
    //     <span className="px-2 py-1 text-xs font-semibold uppercase bg-blue-100 rounded-md text-dark">
    //       Testo breve
    //     </span>
    //     <span className="px-2 py-1 text-xs font-semibold uppercase bg-blue-100 rounded-md text-dark">
    //       Obbligatorio
    //     </span>
    //   </div>
    // </div>
    <div className="flex flex-row items-center space-x-4">
      <div className="flex items-center justify-center w-16 h-16 rounded-lg bg-dark">
        <span className="text-2xl font-bold text-white">T</span>
      </div>
      <div className="flex flex-col h-full">
        <div className="flex flex-row items-baseline space-x-2">
          <h3 className="text-lg font-semibold text-dark">{field.logicName}</h3>
          <span className="font-semibold text-gray-500">{`#${field.physicName}`}</span>
        </div>
        <div className="flex flex-row space-x-2">
          <span className="px-4 py-1 bg-gray-100 rounded-md">Testo breve</span>
          <span className="px-4 py-1 bg-gray-100 rounded-md">Obbligatorio</span>
        </div>
      </div>
    </div>
  );
}
