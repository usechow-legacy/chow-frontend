import type { ActionFunction, LoaderFunction } from "@remix-run/node";
import { json, redirect } from "@remix-run/node";
import { Form, useLoaderData, useNavigate } from "@remix-run/react";
import Button from "~/components/core/button";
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
import { useEffect } from "react";
import useModelsState from "~/store/models.store";
import useEditorState from "~/store/editor.store";
import Dialog from "~/components/core/dialog";
import FieldType from "~/components/models/editor/dialogs/field/fieldType";
import { getAllFieldTypes } from "~/data/fields.data";
import TextArea from "~/components/core/textarea";
import Input from "~/components/core/input";
import { HiArrowPath } from "react-icons/hi2";
import slugify from "slugify";
import { generateRandomSmallHash } from "~/utils";
import InputMessage from "~/components/ui/inputMessage";
import AdvancedOptions from "~/components/models/editor/dialogs/field/advancedOptions";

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
  const { model, models } = useLoaderData<LoaderType>();
  const setModels = useModelsState((state) => state.setModels);
  const editorState = useEditorState((state) => state);

  useEffect(() => {
    setModels(models);
  }, [models, setModels]);

  useEffect(() => {
    console.log(editorState);
  }, [editorState]);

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
          <Button
            variant="primary"
            onClick={() => {
              editorState.selectFieldType.setIsOpen(true);
              editorState.fieldEditor.setAction(Actions.ADD_FIELD);
            }}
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

      <Dialog
        dialogState={editorState.selectFieldType}
        title="Seleziona il tipo del campo"
      >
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
                selected={editorState.selectFieldType.selected}
                onClick={editorState.selectFieldType.setSelected}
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
                onClick={() => {
                  editorState.fieldEditor.setIsOpen(true);
                }}
              >
                Avanti
              </Button>
            </div>
          </div>
        </div>

        <Dialog dialogState={editorState.fieldEditor} title="Aggiungi un campo">
          <Form method="POST" className="space-y-6">
            {/* <input type="hidden" name="redirect_to" value={url} /> */}
            {/* <input
            type="hidden"
            name="field_type"
            value={fieldType || field?.type || 0}
          />
          <input
            type="hidden"
            name="model"
            value={
              models.find((model) => model.id === field?.model_id)
                ?.physical_name || ""
            }
          />
          <input
            type="hidden"
            name="model_id"
            value={searchParams.get("model_id") || 0}
          />
          <input
            type="hidden"
            name="data_type"
            value={
              (searchParams.get("type") as string) === "pages"
                ? "pages"
                : "models"
            }
          /> */}

            <div className="space-y-4">
              <div>
                <div className="flex flex-row space-x-4">
                  <div className="w-60">
                    <Input
                      name="logical_name"
                      type="text"
                      label="Nome"
                      placeholder="Titolo"
                      value={
                        editorState.fieldEditor.values.logical_name as string
                      }
                      setValue={(value) =>
                        editorState.fieldEditor.setValues({
                          ...editorState.fieldEditor.values,
                          logical_name: value,
                          physical_name: slugify(
                            (value as string)?.toLowerCase(),
                            "_"
                          ),
                        })
                      }
                    />
                  </div>

                  <div className="w-60">
                    <Input
                      name="_physical_name"
                      type="text"
                      label="Identificatore"
                      placeholder="@titolo"
                      disabled
                      value={
                        editorState.fieldEditor.values.physical_name as string
                      }
                      setValue={(value) =>
                        editorState.fieldEditor.setValues({
                          ...editorState.fieldEditor.values,
                          physical_name: value,
                        })
                      }
                      action={
                        editorState.fieldEditor.action && (
                          <HiArrowPath
                            size={14}
                            className="cursor-pointer"
                            onClick={() => {
                              if (
                                editorState.fieldEditor.values.logical_name ===
                                ""
                              )
                                return;
                              editorState.fieldEditor.setValues({
                                ...editorState.fieldEditor.values,
                                physical_name: slugify(
                                  `${(
                                    editorState.fieldEditor.values
                                      .logical_name as string
                                  ).toLowerCase()}_${generateRandomSmallHash()}`,
                                  "_"
                                ),
                              });
                            }}
                          />
                        )
                      }
                    />

                    {/* <input
                    type="hidden"
                    name="physical_name"
                    value={values.physical_name}
                  /> */}
                  </div>
                </div>
                <div className="h-1" />
                <InputMessage
                  type="error"
                  error={editorState.fieldEditor.errors.logicalName}
                />
              </div>
              <TextArea
                name="description"
                label="Descrizione"
                placeholder="Descrizione del campo"
                value={""}
                setValue={() => {}}
                error={""}
              />

              <AdvancedOptions
                type={editorState.selectFieldType.selected}
                models={models}
                field={undefined}
                errors={editorState.fieldEditor.errors}
                disabled={false}
              />
            </div>
            <input type="hidden" name="field" value={""} />

            {/* <InputMessage type="error" error={errors.generic} /> */}

            <div className="flex flex-row justify-end space-x-4">
              {/* {action === Actions.ADD_FIELD ? (
              <div>
                <Button
                  variant="secondary"
                  type="button"
                  onClick={() => navigate(-1)}
                >
                  Indietro
                </Button>
              </div>
            ) : (
              <Button
                variant="error"
                type="submit"
                name="action"
                value={Actions.DELETE_FIELD}
                loading={false}
              >
                Elimina
              </Button>
            )} */}

              <Button
                type="submit"
                name="action"
                value={Actions.ADD_FIELD}
                loading={false}
              >
                Salva
              </Button>
            </div>
          </Form>
        </Dialog>
      </Dialog>
    </div>
  );
}
