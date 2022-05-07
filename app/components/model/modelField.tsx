import type { IModelField } from "~/interfaces/models";

type Props = {
  field: IModelField;
};

export default function ModelField({ field }: Props) {
  return (
    <div className="flex flex-row items-center bg-white my-4 p-4 space-x-4 rounded-sm">
      <div className="flex items-center justify-center bg-blue-100 p-2 rounded-sm">
        <span className="text-sm w-4 h-4 flex items-center justify-center">
          T
        </span>
      </div>
      <div className="flex flex-col justify-between">
        <span>{field.logicName}</span>
      </div>
    </div>
  );
}
