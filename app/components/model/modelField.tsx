import type { IModelField } from "~/interfaces/models";

type Props = {
  field: IModelField;
};

export default function ModelField({ field }: Props) {
  return (
    <div className="flex flex-row bg-white my-4 p-4 space-x-4 rounded-xl">
      <div className="flex items-center justify-center bg-gray-200 w-16 h-16 rounded-lg">
        <span className="text-2xl font-medium">T</span>
      </div>
      <div className="flex flex-col justify-between">
        <span>{field.logicName}</span>
        <div className="flex flex-row">
          <div className="text-sm bg-gray-100 py-1 px-4 rounded">String</div>
        </div>
      </div>
    </div>
  );
}
