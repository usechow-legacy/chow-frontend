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
import Errors from "~/constants/errors.constants";
import type { ServiceResponse } from "~/interfaces/core.type";
import type { ModelType } from "~/interfaces/models/model.type";
import useModelsState from "~/store/models.store";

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
    physicalName: "",
    description: "",
    generic: "",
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
    setCurrentModel(models.find((model) => model.id === modelId));
  }, [modelId, models]);

  useEffect(() => {
    if (currentModel) {
      setValues((currentState) => ({
        ...currentState,
        logical_name: currentModel.logical_name,
        physical_name: currentModel.physical_name,
        description: currentModel.description,
      }));
    }
  }, [currentModel]);

  useEffect(() => {
    if (fetcher.data) {
      const data = fetcher.data as ServiceResponse<undefined | unknown>;

      if (!data.success) {
        if (data.error === Errors.NOT_FOUND) {
          setErrors((currentErrors) => ({
            ...currentErrors,
            generic: "Modello non trovato.",
          }));
        }

        if (data.error === Errors.SERVER_ERROR || data.error) {
          setErrors((currentErrors) => ({
            ...currentErrors,
            generic: "Si è verificato un errore, riprova più tardi.",
          }));
        }
      }
    }

    console.log(fetcher);
  }, [fetcher]);

  return (
    <Dialog title={_getTitle(action)}>
      <fetcher.Form method="POST">
        <input type="hidden" name="action" value={action} />

        <div className="space-y-4">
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
                  <HiArrowPath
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

          <TextArea
            name="description"
            label="Descrizione"
            placeholder="Descrizione del campo"
            value={values.description}
            setValue={(value) => setValues({ ...values, description: value })}
          />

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

        <div className="flex flex-row justify-end w-full mt-6">
          <Button type="submit">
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
