import { useLoaderData } from "@remix-run/react";
import invariant from "tiny-invariant";
import { ModelField } from "~/components/model";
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
        content_model_fk: field.content_model_fk,
      };
    }),
  };
};

export default function Model() {
  const model = useLoaderData<IModel>();

  return (
    <div className="flex flex-row grow m-8 space-x-8">
      <div className="flex-1">
        <div>
          <h1 className="text-2xl font-medium">{model.logicName}</h1>
        </div>
        <div>
          {model.fields?.map((field) => (
            <ModelField key={field.id} field={field} />
          ))}
        </div>
      </div>
      <div className="bg-white px-8 py-4 w-80 rounded-xl">Field Types</div>
    </div>
  );
}
