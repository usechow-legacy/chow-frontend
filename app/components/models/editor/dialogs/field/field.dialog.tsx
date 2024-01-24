import { useFetcher, useNavigate, useSearchParams } from "@remix-run/react";
import { useEffect, useState } from "react";
import slugify from "slugify";
import Button from "~/components/core/button";
import Dialog from "~/components/core/dialog";
import Input from "~/components/core/input";
import TextArea from "~/components/core/textarea";
import InputMessage from "~/components/ui/inputMessage";
import Actions from "~/constants/actions.constants";
import type { ServiceResponse } from "~/interfaces/core.type";
import type { FieldType } from "~/interfaces/fields/field.type";
import type { ModelType } from "~/interfaces/models/model.type";
import AdvancedOptions from "./advancedOptions";
import { HiArrowPath } from "react-icons/hi2";
import { generateRandomSmallHash } from "~/utils";

type Props = {
  url: string;
  title: string;
  action: Actions.ADD_FIELD | Actions.EDIT_FIELD;
  models: Array<ModelType>;
  fieldType?: number;
  field?: FieldType;
};

export default function FieldDialog({
  url,
  title,
  action,
  models,
  fieldType,
  field,
}: Props) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const fetcher = useFetcher<ServiceResponse<{ [key: string]: string }>>();

  const [values, setValues] = useState({
    logical_name:
      action === Actions.EDIT_FIELD && !!field ? field.logical_name : "",
    physical_name:
      action === Actions.EDIT_FIELD && !!field ? field.physical_name : "",
    description:
      action === Actions.EDIT_FIELD && !!field ? field.description : "",
  });
  const [errors, setErrors] = useState({
    generic: "",
    logicalName: "",
    physicalName: "",
    description: "",
    placeholder: "",
  });

  const [formState, setFormState] = useState({
    [Actions.ADD_FIELD]: {
      isLoading: false,
    },
    [Actions.EDIT_FIELD]: {
      isLoading: false,
    },
    [Actions.DELETE_FIELD]: {
      isLoading: false,
    },
  });

  useEffect(() => {
    setErrors({
      generic: "",
      logicalName: "",
      physicalName: "",
      description: "",
      placeholder: "",
    });
    const data = fetcher.data as ServiceResponse<unknown>;
    console.log(data);

    if (data && fetcher.state === "idle") {
      if (!data.success) {
        setErrors((currentState) => ({
          ...currentState,
          ...(data as any).data,
        }));
      }
    }

    if (fetcher.state === "submitting" || fetcher.state === "loading") {
      setFormState((currentState) => ({
        ...currentState,
        [fetcher.formData?.get("action") as string]: {
          isLoading: true,
        },
      }));
    } else {
      setFormState({
        [Actions.ADD_FIELD]: {
          isLoading: false,
        },
        [Actions.EDIT_FIELD]: {
          isLoading: false,
        },
        [Actions.DELETE_FIELD]: {
          isLoading: false,
        },
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetcher]);

  useEffect(() => {
    if (action === Actions.ADD_FIELD) {
      setValues((currentState) => ({
        ...currentState,
        physical_name: slugify(values?.logical_name?.toLowerCase(), "_"),
      }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [values.logical_name]);

  useEffect(() => {
    setErrors({
      logicalName: "",
      physicalName: "",
      description: "",
      generic: "",
      placeholder: "",
    });
  }, [values]);

  return (
    <Dialog title={title}>
      <fetcher.Form method="POST" className="space-y-6">
        <input type="hidden" name="redirect_to" value={url} />
        <input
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
        />

        <div className="space-y-4">
          <div>
            <div className="flex flex-row space-x-4">
              <div className="w-60">
                <Input
                  name="logical_name"
                  type="text"
                  label="Nome"
                  placeholder="Titolo"
                  value={values.logical_name}
                  setValue={(value) =>
                    setValues({ ...values, logical_name: value })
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
                  value={values.physical_name}
                  setValue={(value) =>
                    setValues({ ...values, physical_name: value })
                  }
                  action={
                    action === Actions.ADD_FIELD && (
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
                    )
                  }
                />

                <input
                  type="hidden"
                  name="physical_name"
                  value={values.physical_name}
                />
              </div>
            </div>
            <div className="h-1" />
            <InputMessage type="error" error={errors.logicalName} />
          </div>
          <TextArea
            name="description"
            label="Descrizione"
            placeholder="Descrizione del campo"
            value={values.description}
            setValue={(value) => setValues({ ...values, description: value })}
            error={errors.description}
          />

          <AdvancedOptions
            type={_getFieldType(action, field, searchParams)}
            models={models}
            field={field}
            errors={errors}
            disabled={action === Actions.EDIT_FIELD}
          />
        </div>
        <input type="hidden" name="field" value={field?.physical_name} />

        <InputMessage type="error" error={errors.generic} />

        <div className="flex flex-row justify-end space-x-4">
          {action === Actions.ADD_FIELD ? (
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
              loading={formState.delete_field.isLoading}
            >
              Elimina
            </Button>
          )}

          <Button
            type="submit"
            name="action"
            value={action}
            loading={
              formState.edit_field.isLoading || formState.add_field.isLoading
            }
          >
            Salva
          </Button>
        </div>
      </fetcher.Form>
    </Dialog>
  );
}

const _getFieldType = (
  action: string,
  field: FieldType | undefined,
  searchParams: URLSearchParams
) => {
  if (action === Actions.ADD_FIELD) {
    return Number.parseInt(searchParams.get("field_type") as string) || 0;
  }

  return field?.type || 0;
};
