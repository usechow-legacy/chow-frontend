import type { IModelField } from "~/interfaces/models";

type Props = {
  field: IModelField;
};

export default function ModelField({ field }: Props) {
  return (
    // <div className="w-full flex flex-row items-center justify-between py-4">
    //   <div className="flex flex-row items-center space-x-4">
    //     {/* <div className="bg-dark w-10 h-10 flex items-center justify-center rounded-lg">
    //       <span className="text-white font-bold">T</span>
    //     </div> */}
    //     <div className="flex flex-row items-baseline space-x-2">
    //       <h3 className="text-dark text-lg font-semibold">{field.logicName}</h3>
    //       <span className="text-gray-500 font-semibold">{`#${field.physicName}`}</span>
    //     </div>
    //   </div>
    //   <div className="flex flex-row space-x-2">
    //     <span className="text-xs uppercase font-semibold text-dark py-1 px-2 bg-blue-100 rounded-md">
    //       Testo breve
    //     </span>
    //     <span className="text-xs uppercase font-semibold text-dark py-1 px-2 bg-blue-100 rounded-md">
    //       Obbligatorio
    //     </span>
    //   </div>
    // </div>
    <div className="flex flex-row items-center space-x-4">
      <div className="bg-dark w-16 h-16 flex items-center justify-center rounded-lg">
        <span className="text-white font-bold text-2xl">T</span>
      </div>
      <div className="flex flex-col h-full">
        <div className="flex flex-row items-baseline space-x-2">
          <h3 className="text-dark text-lg font-semibold">{field.logicName}</h3>
          <span className="text-gray-500 font-semibold">{`#${field.physicName}`}</span>
        </div>
        <div className="flex flex-row space-x-2">
          <span className="py-1 px-4 bg-gray-100 rounded-md">Testo breve</span>
          <span className="py-1 px-4 bg-gray-100 rounded-md">Obbligatorio</span>
        </div>
      </div>
    </div>
  );
}
