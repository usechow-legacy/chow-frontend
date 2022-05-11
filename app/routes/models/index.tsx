import { useLoaderData } from "@remix-run/react";
import type { IModel, IModelResponse } from "~/interfaces/models";

export const loader = async () => {
  const response = await fetch(`http://api.sonomandeep.com/v1/model`);
  const models: IModelResponse[] = await response.json();

  return models.map((model) => {
    return {
      id: model.id,
      logicName: model.logic_name,
      physicName: model.physic_name,
    };
  });
};

export default function Models() {
  const models = useLoaderData<IModel[]>();

  return (
    <div className="flex items-center justify-center grow">
      {models.map((model) => (
        <div key={model.id}>{model.logicName}</div>
      ))}
    </div>
  );
}
