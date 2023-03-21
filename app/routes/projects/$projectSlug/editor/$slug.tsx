import type { ActionFunction, LoaderFunction } from "@remix-run/node";
import { redirect } from "@remix-run/node";
import { json } from "@remix-run/node";
import { useLoaderData, useNavigate, useSearchParams } from "@remix-run/react";
import Button from "~/components/core/button";
import AddFieldDialog from "~/components/models/editor/dialogs/addField/addField";
import SelectFieldTypeDialog from "~/components/models/editor/dialogs/addField/selectFieldType";
import UpdateFieldDialog from "~/components/models/editor/dialogs/updateField";
import Field from "~/components/models/editor/field";
import { buildApiLink } from "~/constants";
import type { ModelType } from "~/interfaces/models/model.type";
import { addField, deleteField, updateField } from "~/services/models.service";
import { getAccessTokenAndPayload } from "~/utils/session.server";

type LoaderType = {
  url: string;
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

  return json<LoaderType>({ url: new URL(request.url).pathname, model });
};

export const action: ActionFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const body = await request.formData();
  const action = body.get("action");
  const modelId = Number.parseInt(body.get("model_id") as string);
  const fieldType = Number.parseInt(body.get("field_type") as string);
  const logicalName = body.get("logical_name") as string;
  const description = body.get("description") as string;

  switch (action) {
    case "add_field":
      const physicalName = body.get("physical_name") as string;
      console.log({
        accessToken,
        modelId,
        fieldType,
        logicalName,
        physicalName,
        description,
        project: params.projectSlug!,
      });

      {
   accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEsImVtYWlsIjoibWFuZGVlcEB1c2VjaG93LmNvbSIsImNsaWVudF9pZCI6IjBlYTFiZTE4LTkyZDAtNDk2MC1hYmY5LTJmODVmZTU2ZmJlOCIsImlhdCI6MTY3OTM5OTkwOCwiZXhwIjoxNjc5NDAwNTA4fQ.6iwF1mHn3D2cdsfoeOGJJXSS0T8bXhGG0QB19gNo-jc',
   modelId: 1,
   fieldType: 0,
   logicalName: 'Titolo',
   physicalName: 'titolo',
   description: "Titolo dell'articolo",
   project: 'acme'
 }

      await addField(
        accessToken,
        modelId,
        fieldType,
        logicalName,
        physicalName,
        description,
        true,
        params.projectSlug!
      );
      return redirect(`/projects/${params.projectSlug}/editor/articles`);

    case "edit_field":
      const data = await updateField({
        token: accessToken,
        project: params.projectSlug as string,
        model: params.slug as string,
        field: body.get("field") as string,
        data: { logical_name: logicalName, description },
      });

      console.log({ data });
      return redirect(`/projects/${params.projectSlug}/editor/articles`);

    case "delete_field":
      await deleteField({
        token: accessToken,
        project: params.projectSlug!,
        model: params.slug as string,
        field: body.get("field") as string,
      });
      return redirect(`/projects/${params.projectSlug}/editor/articles`);

    default:
      throw new Error("Invalid action");
  }
};

export default function Model() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { url, model } = useLoaderData<LoaderType>();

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
          model.fields
            .sort((fieldA, fieldB) => fieldA.id - fieldB.id)
            .map((field) => (
              <Field
                key={field.id}
                id={field.id}
                logicalName={field.logical_name}
                physicalName={field.physical_name}
                description={field.description}
                type={field.type}
              />
            ))}
      </div>

      {searchParams.get("action") === "select_field_type" && (
        <SelectFieldTypeDialog url={url} />
      )}

      {searchParams.get("action") === "add_field" && (
        <AddFieldDialog url={url} />
      )}

      {searchParams.get("action") === "edit_field" && (
        <UpdateFieldDialog
          url={url}
          field={
            model.fields?.find(
              (field) =>
                (searchParams.get("field") as string) === field.physical_name
            )!
          }
        />
      )}
    </div>
  );
}
