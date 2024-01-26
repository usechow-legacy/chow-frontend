import type { ActionFunction, LoaderFunction } from "@remix-run/node";
import { json, redirect } from "@remix-run/node";
import { useLoaderData, useNavigate, useSearchParams } from "@remix-run/react";
import Button from "~/components/core/button";
import FieldDialog from "~/components/models/editor/dialogs/field/field.dialog";
import SelectFieldTypeDialog from "~/components/models/editor/dialogs/field/selectFieldType";
import Field from "~/components/models/editor/field";
import { buildApiLink, routes } from "~/constants";
import type { ModelType } from "~/interfaces/models/model.type";
import {
  addField,
  deleteField,
  getModels,
  updateField,
} from "~/services/models.service";
import { getAccessTokenAndPayload } from "~/utils/session.server";
import Actions from "~/constants/actions.constants";
import { useEffect, useState } from "react";
import useModelsState from "~/store/models.store";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogHeading,
} from "~/components/core/dialog";
import { getAllFieldTypes } from "~/data/fields.data";
import FieldType from "~/components/models/editor/dialogs/field/fieldType";

type LoaderType = {
  url: string;
  model: ModelType;
  models: Array<ModelType>;
};

export const loader: LoaderFunction = async ({ request, params }) => {
  const slug = params.slug as string;
  const { accessToken } = await getAccessTokenAndPayload(request);
  const models = await getModels({
    token: accessToken,
    project: params.projectSlug!,
  });

  const modelResponse = await fetch(buildApiLink(`/models/${slug}`), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      project: params.projectSlug!,
    },
  });
  const model: ModelType = await modelResponse.json();

  return json<LoaderType>({
    url: new URL(request.url).pathname,
    model,
    models,
  });
};

export const action: ActionFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const body = await request.formData();
  const action = body.get("action") as Actions;
  const redirectTo = body.get("redirect_to") as string;

  switch (action) {
    case Actions.ADD_FIELD: {
      const response = await addField({
        token: accessToken,
        project: params.projectSlug as string,
        body,
      });

      if (response.success) {
        return redirect(redirectTo);
      }

      return response;
    }

    case Actions.EDIT_FIELD: {
      const response = await updateField({
        token: accessToken,
        project: params.projectSlug as string,
        body,
      });

      if (response.success) {
        return redirect(redirectTo);
      }

      return response;
    }

    case Actions.DELETE_FIELD: {
      const response = await deleteField({
        token: accessToken,
        project: params.projectSlug!,
        model: params.slug as string,
        field: body.get("field") as string,
      });

      if (response.success) {
        return redirect(redirectTo);
      }

      return response;
    }

    default:
      throw new Error("Invalid action");
  }
};

export default function Model() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { url, model, models } = useLoaderData<LoaderType>();
  const setModels = useModelsState((state) => state.setModels);
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    console.log(isOpen);
  }, [isOpen]);

  useEffect(() => {
    setModels(models);
  }, [models, setModels]);

  return (
    <Dialog isOpen={isOpen} setIsOpen={setIsOpen}>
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
            <Button
              variant="secondary"
              onClick={() => {
                navigate(
                  routes.editor.models.editModelUri(model.id, model.section_id)
                );
              }}
            >
              Modifica
            </Button>
            <Button variant="primary" onClick={() => setIsOpen(true)}>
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

        {/* {searchParams.get("action") === Actions.SELECT_FIELD_TYPE && (
        <SelectFieldTypeDialog url={url} />
      )}

      {searchParams.get("action") === Actions.ADD_FIELD && (
        <FieldDialog
          url={url}
          title="Aggiungi un nuovo campo"
          action={Actions.ADD_FIELD}
          models={models}
          fieldType={parseInt(searchParams.get("field_type") as string)}
        />
      )}

      {searchParams.get("action") === Actions.EDIT_FIELD && (
        <FieldDialog
          url={url}
          title="Modifica un campo"
          action={Actions.EDIT_FIELD}
          models={models}
          field={model.fields?.find(
            (field) =>
              (searchParams.get("field") as string) === field?.physical_name
          )}
        />
      )} */}
      </div>

      <DialogContent>
        <DialogHeading title="Seleziona il tipo del campo" />
        <DialogBody>
          <div className="space-y-6">
            <input
              type="hidden"
              name="action"
              value={Actions.SELECT_FIELD_TYPE}
            />

            <div className="grid w-full grid-cols-2 gap-4">
              {getAllFieldTypes({ size: 32 }).map((fieldType) => (
                <FieldType
                  key={fieldType.id}
                  id={fieldType.id}
                  selected={0}
                  onClick={(value: any) => console.log(value)}
                />
              ))}
            </div>

            <div className="flex flex-row justify-end space-x-4">
              <div>
                <Button
                  variant="secondary"
                  type="button"
                  onClick={() => {
                    navigate(-1);
                  }}
                >
                  Annulla
                </Button>
              </div>

              <div>
                <Button
                  type="button"
                  onClick={(event) => {
                    // searchParams.delete("action");
                    // searchParams.append("action", Actions.ADD_FIELD);
                    // searchParams.append("field_type", selected.toString());
                    // navigate(`?${searchParams.toString()}`);
                  }}
                >
                  Avanti
                </Button>
              </div>
            </div>
          </div>
        </DialogBody>
      </DialogContent>
    </Dialog>
  );
}
