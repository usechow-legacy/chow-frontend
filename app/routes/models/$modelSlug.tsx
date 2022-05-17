import { useLoaderData } from "@remix-run/react";
import invariant from "tiny-invariant";
import { ModelField } from "~/components/model";
import { Button } from "~/components/ui";
import type { IModel, IModelResponse } from "~/interfaces/models";

export const loader = async ({ params }: { params: { modelSlug: string } }) => {
  invariant(params.modelSlug, "Expected params.modelSlug");

  const response = await fetch(
    `http://api.sonomandeep.com/v1/model/${params.modelSlug}`
  );
  const model: IModelResponse = await response.json();

  return {
    id: model.id,
    logicName: model.logic_name,
    physicName: model.physic_name,
    description: model.description,
    fields: model.fields?.map((field) => {
      return {
        id: field.id,
        logicName: field.logic_name,
        physicName: field.physic_name,
        description: field.description,
        contentFodelFk: field.content_model_fk,
      };
    }),
  };
};

export default function Model() {
  const model = useLoaderData<IModel>();

  return (
    <div className="flex flex-row h-full p-4 justify-between">
      <div className="mx-12 w-full">
        <h1 className="text-2xl font-semibold text-dark">Articolo</h1>
        <div className="h-4" />
        <div className="w-full space-y-6">
          {model.fields?.map((field) => (
            <ModelField key={field.id} field={field} />
          ))}
        </div>
        <div className="w-full flex flex-row justify-end">
          <button className="bg-primary py-2 px-4 text-white rounded-lg">
            Aggiungi campo
          </button>
        </div>
      </div>
      <div className="w-96 bg-dark rounded-2xl p-8 text-white">
        <h2 className="text-xl font-semibold">Informazioni</h2>
      </div>
    </div>
  );
}
