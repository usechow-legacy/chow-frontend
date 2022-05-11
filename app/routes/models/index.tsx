import { useLoaderData } from "@remix-run/react";
import type { IModel, IModelResponse } from "~/interfaces/models";
import dayjs from "dayjs";

export const loader = async () => {
  const response = await fetch(`http://api.sonomandeep.com/v1/model`);
  const models: IModelResponse[] = await response.json();

  return models.map((model) => {
    return {
      id: model.id,
      logicName: model.logic_name,
      physicName: model.physic_name,
      createdAt: model.created_at,
    };
  });
};

export default function Models() {
  const models = useLoaderData<IModel[]>();

  return (
    <div className="mx-16 my-8 w-full">
      <div className="flex flex-row items-center justify-between">
        <h2 className="text-2xl font-semibold">Modelli</h2>
        <div className="flex flex-row items-center space-x-4">
          <div className="w-8 h-8 bg-gray-100 rounded-lg" />
          <div className="w-8 h-8 bg-gray-100 rounded-lg" />
          <div className="py-2 px-8 bg-black text-white rounded-lg">
            <span>Aggiungi Modello</span>
          </div>
        </div>
      </div>
      <div className="mt-8">
        <div className="grid grid-cols-5 border-b border-black pb-4">
          <div className="w-full">Nome</div>
          <div className="w-full">Identificativo</div>
          <div className="w-full">Elementi</div>
          <div className="w-full">Data creazione</div>
          <div className="w-full">Autore</div>
        </div>

        {models.map((model, index) => {
          return (
            <div
              key={model.id}
              className={`grid grid-cols-5 py-6 cursor-pointer hover:bg-gray-50 ${
                models.length - 1 !== index && "border-b border-gray-200"
              }`}
            >
              <div className="w-full">{model.logicName}</div>
              <div className="w-full">{model.physicName}</div>
              <div className="w-full">{Math.floor(Math.random() * 5000)}</div>
              <div className="w-full">
                {dayjs(model.createdAt).format("DD/MM/YYYY")}
              </div>
              <div className="w-full">Mandeep Singh</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
