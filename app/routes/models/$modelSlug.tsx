import { useLoaderData } from "@remix-run/react";
import invariant from "tiny-invariant";
import type { IModel } from "~/interfaces/models";

export const loader = async ({ params }: { params: { modelSlug: string } }) => {
  invariant(params.modelSlug, "Expected params.modelSlug");

  const response = await fetch(
    `http://api.sonomandeep.com/v1/model/${params.modelSlug}`
  );
  const model: IModel = await response.json();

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
  const model = useLoaderData();
  console.log(model);

  return (
    <div className="flex flex-row grow mx-8">
      <div className="flex-1 bg-green-50">{model.logicName}</div>
      <div className="bg-yellow-50">Add Fields</div>
    </div>
  );
}
