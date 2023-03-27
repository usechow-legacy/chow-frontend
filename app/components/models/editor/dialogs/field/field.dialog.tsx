import { useFetcher, useNavigate, useSearchParams } from "@remix-run/react";
import { useEffect, useState } from "react";
import { IoReload } from "react-icons/io5";
import slugify from "slugify";
import Button from "~/components/core/button";
import Dialog from "~/components/core/dialog";
import Input from "~/components/core/input";
import Select from "~/components/core/select";
import TextArea from "~/components/core/textarea";
import InputMessage from "~/components/ui/inputMessage";
import Actions from "~/constants/actions.constants";
import type { FieldType } from "~/interfaces/models/field.type";
import type { ModelType } from "~/interfaces/models/model.type";

type Props = {
  url: string;
  title: string;
  action: Actions.ADD_FIELD | Actions.EDIT_FIELD;
  models: Array<ModelType>;
  field?: FieldType;
};

export default function FieldDialog({
  url,
  title,
  action,
  models,
  field,
}: Props) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const fetcher = useFetcher();

  const [values, setValues] = useState({
    logical_name:
      action === Actions.EDIT_FIELD && !!field ? field.logical_name : "",
    physical_name:
      action === Actions.EDIT_FIELD && !!field ? field.physical_name : "",
    description:
      action === Actions.EDIT_FIELD && !!field ? field.description : "",
  });

  const [formState, setFormState] = useState({
    [Actions.EDIT_FIELD]: {
      isLoading: false,
    },
    [Actions.DELETE_FIELD]: {
      isLoading: false,
    },
  });

  useEffect(() => {
    console.log(fetcher.data);

    if (fetcher.state === "submitting") {
      setFormState((currentState) => ({
        ...currentState,
        [fetcher.submission.formData.get("action") as string]: {
          isLoading: true,
        },
      }));
    } else {
      setFormState((currentState) => ({
        ...currentState,
        [Actions.EDIT_FIELD]: {
          isLoading: false,
        },
        [Actions.DELETE_FIELD]: {
          isLoading: false,
        },
      }));
    }
  }, [fetcher]);

  useEffect(() => {
    setValues((currentState) => ({
      ...currentState,
      physical_name: slugify(values?.logical_name?.toLowerCase()),
    }));
  }, [values.logical_name]);

  return (
    <Dialog url={url} title={title}>
      <fetcher.Form method="post" className="space-y-6">
        <input
          type="hidden"
          name="field_type"
          value={searchParams.get("field_type") || 0}
        />
        <input
          type="hidden"
          name="model_id"
          value={searchParams.get("model_id") || 0}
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
                    <IoReload
                      size={14}
                      className="cursor-pointer"
                      onClick={() => console.log("Slug reloaded")}
                    />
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
            {/* <InputMessage
                        type="error"
                        error="Questo nome fisico è già stato utilizzato."
                      /> */}
          </div>
          <TextArea
            name="description"
            label="Descrizione"
            placeholder="Descrizione del campo"
            value={values.description}
            setValue={(value) => setValues({ ...values, description: value })}
          />

          {/* {console.log(_getFieldType(action, field, searchParams))} */}
        </div>
        <input type="hidden" name="field" value={field?.physical_name} />

        <div className="flex flex-row justify-end space-x-4">
          {action === Actions.ADD_FIELD ? (
            <div>
              <Button
                variant="secondary"
                type="button"
                onClick={() => navigate(`?action=${Actions.SELECT_FIELD_TYPE}`)}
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
            loading={formState.edit_field.isLoading}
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
    return searchParams.get("field_type") || 0;
  }

  return field?.type || 0;
};
