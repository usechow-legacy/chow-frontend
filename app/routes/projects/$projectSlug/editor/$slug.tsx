import type { LoaderFunction } from "@remix-run/node";
import { json } from "@remix-run/node";
import { useLoaderData, useNavigate } from "@remix-run/react";
import Field from "~/components/models/editor/field";
import { Button } from "~/components/ui";
import { buildApiLink } from "~/constants";
import type { ModelType } from "~/interfaces/models/model.type";
import { getAccessTokenAndPayload } from "~/utils/session.server";

type LoaderType = {
  model: ModelType;
};

export const loader: LoaderFunction = async ({ request, params }) => {
  const slug = params.slug as string;
  const { accessToken } = await getAccessTokenAndPayload(request);

  const modelResponse = await fetch(buildApiLink(`/models/${slug}`), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      project: params.projectSlug!,
    },
  });
  const model: ModelType = await modelResponse.json();

  return json<LoaderType>({ model });
};

export default function Model() {
  const { model } = useLoaderData<LoaderType>();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col w-full h-full">
      <div className="flex flex-row items-center justify-between px-8 py-6 border-b border-gray-94">
        <div className="flex flex-col space-y-3">
          <div className="flex flex-row items-baseline space-x-2">
            <h3 className="font-semibold leading-none text-black">
              {model.logical_name}
            </h3>
            <h4 className="text-sm leading-none text-gray-84">
              #{model.physical_name}
            </h4>
          </div>
          <p className="text-black text-opacity-70">{model.description}</p>
        </div>
        <div className="flex flex-row space-x-4">
          <Button variant="secondary">Modifica</Button>
          <Button
            variant="primary"
            onClick={() =>
              navigate(`?action=select_field_type&model_id=${model.id}`)
            }
          >
            Aggiungi un campo
          </Button>
        </div>
      </div>
      <div className="w-full h-full px-8 py-6 space-y-2">
        {model.fields &&
          model.fields.map((field) => (
            <Field
              key={field.id}
              logicalName={field.logical_name}
              physicalName={field.physical_name}
              description="Titolo dell'articolo"
            />
          ))}
      </div>
    </div>
  );
}
