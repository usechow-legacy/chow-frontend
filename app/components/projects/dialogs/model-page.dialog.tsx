import { useFetcher } from "@remix-run/react";
import { useEffect, useState } from "react";
import { HiArrowPath } from "react-icons/hi2";
import slugify from "slugify";
import Button from "~/components/core/button";
import Dialog from "~/components/core/dialog";
import Input from "~/components/core/input";
import TextArea from "~/components/core/textarea";
import InputMessage from "~/components/ui/inputMessage";
import Actions from "~/constants/actions.constants";
import type { ServiceResponse } from "~/interfaces/core.type";
import type { ModelType } from "~/interfaces/models/model.type";
import type { SectionType } from "~/interfaces/models/section.type";
import useEditorState from "~/store/editor.store";
import useModelsState from "~/store/models.store";
import { generateRandomSmallHash } from "~/utils";

type Props = {
  sections: Array<SectionType>;
  modelId?: number;
};

export default function ModelPageDialog({ sections, modelId }: Props) {
  const fetcher = useFetcher();
  const models = useModelsState((state) => state.models);
  const { modelDialogState } = useEditorState((state) => state);

  const [values, setValues] = useState({
    logical_name: "",
    physical_name: "",
    description: "",
    section_id: modelDialogState.section,
  });
  const [currentModel, setCurrentModel] = useState<ModelType | undefined>(
    undefined
  );

  useEffect(() => {
    setValues({
      logical_name: modelDialogState.model?.logical_name || "",
      physical_name: modelDialogState.model?.physical_name || "",
      description: modelDialogState.model?.description || "",
      section_id: modelDialogState.section,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modelDialogState.model]);

  const [errors, setErrors] = useState({
    logicalName: "",
    description: "",
    generic: "",
  });

  const [formState, setFormState] = useState({
    [Actions.ADD_MODEL]: {
      isLoading: false,
    },
    [Actions.EDIT_MODEL]: {
      isLoading: false,
    },
    [Actions.DELETE_MODEL]: {
      isLoading: false,
    },
  });

  useEffect(() => {
    if (modelDialogState.action === Actions.ADD_MODEL) {
      setValues({
        ...values,
        physical_name: slugify(values.logical_name.toLowerCase(), "_"),
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [values.logical_name]);

  useEffect(() => {
    setErrors({
      logicalName: "",
      description: "",
      generic: "",
    });
  }, [values]);

  useEffect(() => {
    setCurrentModel(models.find((model) => model.id === modelId));
  }, [modelId, models]);

  useEffect(() => {
    if (currentModel && !fetcher.data) {
      setValues((currentState) => ({
        ...currentState,
        logical_name: currentModel.logical_name,
        physical_name: currentModel.physical_name,
        description: currentModel.description,
      }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentModel]);

  useEffect(() => {
    setErrors({
      logicalName: "",
      description: "",
      generic: "",
    });

    if (fetcher.state === "submitting" || fetcher.state === "loading") {
      setFormState((currentState) => ({
        ...currentState,
        [fetcher.formData?.get("action") as string]: {
          isLoading: true,
        },
      }));
    } else {
      setFormState(() => ({
        [Actions.ADD_MODEL]: {
          isLoading: false,
        },
        [Actions.EDIT_MODEL]: {
          isLoading: false,
        },
        [Actions.DELETE_MODEL]: {
          isLoading: false,
        },
      }));
    }

    if (fetcher.data && fetcher.state === "idle") {
      const data = fetcher.data as ServiceResponse<undefined | unknown>;
      console.log(data);

      if (data.success) {
        modelDialogState.setIsOpenAndSectionAndModel(
          false,
          undefined,
          undefined,
          undefined
        );
        setValues({
          logical_name: "",
          physical_name: "",
          description: "",
          section_id: modelDialogState.section,
        });
        setErrors({
          logicalName: "",
          description: "",
          generic: "",
        });
      } else {
        setErrors({
          ...errors,
          ...(data as any).data,
        });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetcher]);

  return (
    <Dialog
      title={_getTitle(modelDialogState.action)}
      dialogState={modelDialogState}
      onClose={() => {
        modelDialogState.setIsOpenAndSection(false, undefined, undefined);
        setValues({
          logical_name: "",
          physical_name: "",
          description: "",
          section_id: modelDialogState.section,
        });
        setErrors({
          logicalName: "",
          description: "",
          generic: "",
        });
      }}
    >
      <fetcher.Form method="POST" className="mt-6">
        <div className="space-y-4">
          <div className="flex flex-col space-y-2">
            <div className="flex flex-row space-x-4">
              <div className="w-60">
                <Input
                  name="logical_name"
                  type="text"
                  label="Nome"
                  placeholder="Articoli"
                  value={values.logical_name}
                  setValue={(value) =>
                    setValues({ ...values, logical_name: value })
                  }
                />
              </div>

              <div className="w-60">
                <Input
                  name="physical_name_generator"
                  type="text"
                  label="Identificatore"
                  placeholder="@articoli"
                  disabled
                  value={values.physical_name}
                  setValue={(value) =>
                    setValues({ ...values, physical_name: value })
                  }
                  action={
                    modelDialogState.action === Actions.ADD_MODEL ? (
                      <HiArrowPath
                        size={14}
                        className="cursor-pointer"
                        onClick={() => {
                          if (values.logical_name === "") return;
                          setValues({
                            ...values,
                            physical_name: slugify(
                              `${values.logical_name.toLowerCase()}_${generateRandomSmallHash()}`,
                              "_"
                            ),
                          });
                        }}
                      />
                    ) : undefined
                  }
                />

                <input
                  type="hidden"
                  name="physical_name"
                  value={values.physical_name}
                />
              </div>
            </div>

            {errors.logicalName && (
              <div>
                <InputMessage error={errors.logicalName} type="error" />
              </div>
            )}
          </div>

          <div className="flex flex-col space-y-2">
            <TextArea
              name="description"
              label="Descrizione"
              placeholder="Descrizione del campo"
              value={values.description}
              setValue={(value) => setValues({ ...values, description: value })}
            />
            {errors.description && (
              <div>
                <InputMessage error={errors.description} type="error" />
              </div>
            )}
          </div>

          <Input
            disabled
            name="_section"
            type="text"
            label="Sezione"
            value={
              sections.find(
                (current) => current.id === modelDialogState.section
              )?.logical_name || ""
            }
            setValue={() => {}}
          />
          <input
            type="hidden"
            name="section"
            value={modelDialogState.section}
          />
        </div>

        {errors.generic && (
          <div className="mt-2">
            <InputMessage error={errors.generic} type="error" />
          </div>
        )}

        <div className="flex flex-row justify-end w-full mt-6 space-x-4">
          {modelDialogState.action === Actions.EDIT_MODEL && (
            <>
              <input
                type="hidden"
                name="model"
                value={modelDialogState.model?.physical_name}
              />
              <Button
                type="submit"
                loading={formState.delete_model.isLoading}
                variant="error"
                name="action"
                value={Actions.DELETE_MODEL}
              >
                Elimina
              </Button>
            </>
          )}

          <Button
            type="button"
            variant="secondary"
            onClick={() =>
              modelDialogState.setIsOpenAndSection(false, undefined, undefined)
            }
          >
            Annulla
          </Button>

          <Button
            type="submit"
            loading={
              formState.add_model.isLoading || formState.edit_model.isLoading
            }
            name="action"
            value={modelDialogState.action}
          >
            {modelDialogState.action === Actions.ADD_MODEL ||
            modelDialogState.action === Actions.ADD_PAGE
              ? "Aggiungi"
              : "Salva"}
          </Button>
        </div>
      </fetcher.Form>
    </Dialog>
  );
}

const _getTitle = (
  action:
    | Actions.ADD_MODEL
    | Actions.EDIT_MODEL
    | Actions.ADD_PAGE
    | Actions.EDIT_PAGE
    | undefined
) => {
  switch (action) {
    case Actions.ADD_MODEL:
      return "Aggiungi un nuovo modello";

    case Actions.EDIT_MODEL:
      return "Modifica un modello";

    case Actions.ADD_PAGE:
      return "Aggiungi una nuova pagina";

    case Actions.EDIT_PAGE:
      return "Modifica una pagina";

    default:
      return "Azione non riconosciuta";
  }
};
