import { useFetcher, useNavigate } from "@remix-run/react";
import { useEffect, useState } from "react";
import { HiArrowPath } from "react-icons/hi2";
import slugify from "slugify";
import Button from "~/components/core/button";
import Dialog from "~/components/core/dialog";
import Input from "~/components/core/input";
import TextArea from "~/components/core/textarea";
import InputMessage from "~/components/ui/inputMessage";
import Actions from "~/constants/actions.constants";
import Errors from "~/constants/errors.constants";
import type { ServiceResponse } from "~/interfaces/core.type";
import type { ModelType } from "~/interfaces/models/model.type";
import useModelsState from "~/store/models.store";
import { generateRandomSmallHash } from "~/utils";

type AcceptedActions =
  | Actions.ADD_MODEL
  | Actions.EDIT_MODEL
  | Actions.ADD_PAGE
  | Actions.EDIT_PAGE;

type Props = {
  action: AcceptedActions;
  section: {
    id: number;
    label: string;
  };
  modelId?: number;
};

export default function ModelPageDialog({ action, section, modelId }: Props) {
  const navigate = useNavigate();
  const fetcher = useFetcher();
  const models = useModelsState((state) => state.models);

  const [values, setValues] = useState({
    logical_name: "",
    physical_name: "",
    description: "",
    section_id: section.id,
  });
  const [currentModel, setCurrentModel] = useState<ModelType | undefined>(
    undefined
  );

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
    if (action === Actions.ADD_MODEL) {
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
    console.log(fetcher.formData?.get("action"));

    setErrors({
      logicalName: "",
      description: "",
      generic: "",
    });

    if (fetcher.state === "submitting") {
      setFormState((currentState) => ({
        ...currentState,
        [fetcher.formData?.get("action") as string]: {
          isLoading: true,
        },
      }));
    } else {
      setFormState((currentState) => ({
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

      if (!data.success) {
        if (data.error === Errors.NOT_FOUND) {
          setErrors((currentErrors) => ({
            ...currentErrors,
            generic: "Modello non trovato.",
          }));
        }

        if (data.error === Errors.VALIDATION) {
          const errors = data.data as any;
          console.log(errors);

          setErrors((currentErrors) => ({
            ...currentErrors,
            logicalName: errors?.logicalName,
            description: errors?.description,
          }));
        }

        if (data.error === Errors.SERVER_ERROR) {
          setErrors((currentErrors) => ({
            ...currentErrors,
            generic: "Si è verificato un errore, riprova più tardi.",
          }));
        }
      }
    }
  }, [fetcher]);

  function closeModal() {
    navigate(-1);
  }

  return (
    <Dialog title={_getTitle(action)}>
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
                    action === Actions.ADD_MODEL ? (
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
            value={section.label}
            setValue={() => {}}
          />
          <input type="hidden" name="section" value={values.section_id} />
        </div>

        {errors.generic && (
          <div className="mt-2">
            <InputMessage error={errors.generic} type="error" />
          </div>
        )}

        <div className="flex flex-row justify-end w-full mt-6 space-x-4">
          {action === Actions.EDIT_MODEL && (
            <>
              <input
                type="hidden"
                name="model"
                value={currentModel?.physical_name}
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

          <Button type="button" variant="secondary" onClick={closeModal}>
            Annulla
          </Button>

          <Button
            type="submit"
            loading={
              formState.add_model.isLoading || formState.edit_model.isLoading
            }
            name="action"
            value={action}
          >
            {action === Actions.ADD_MODEL || action === Actions.ADD_PAGE
              ? "Aggiungi"
              : "Salva"}
          </Button>
        </div>
      </fetcher.Form>
    </Dialog>
  );
}

const _getTitle = (action: AcceptedActions) => {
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
      throw `${action} is not a valid action`;
  }
};
