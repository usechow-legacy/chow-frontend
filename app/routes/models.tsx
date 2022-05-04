import { Outlet, useLoaderData } from "@remix-run/react";
import { ModelSidebar } from "~/components/model";
import { constants } from "~/constants";
import type { IModel, IModelResponse } from "~/interfaces/models";

export const meta = () => {
  return {
    title: "Chow | Models",
  };
};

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
    <div className="flex flex-row h-full">
      <ModelSidebar models={models} />
      <Outlet />
    </div>
  );
}
