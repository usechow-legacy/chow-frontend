import { Form } from "@remix-run/react";
import { useEffect, useState } from "react";
import { HiArrowPath } from "react-icons/hi2";
import slugify from "slugify";
import Button from "~/components/core/button";
import Dialog from "~/components/core/dialog";
import Input from "~/components/core/input";
import TextArea from "~/components/core/textarea";
import Actions from "~/constants/actions.constants";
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

  useEffect(() => {
    setValues({
      ...values,
      physical_name: slugify(values.logical_name.toLowerCase(), "_"),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [values.logical_name]);

  useEffect(() => {
    console.log({
      modelId,
      models,
      cond: models.find((model) => model.id === modelId),
    });
    setCurrentModel(models.find((model) => model.id === modelId));
  }, []);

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

  return (
    <Dialog title={_getTitle(action)}>
      <Form method="POST" className="space-y-6">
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

        <div className="flex flex-row justify-end w-full">
          <Button type="submit">
            {action === Actions.ADD_MODEL || action === Actions.ADD_PAGE
              ? "Aggiungi"
              : "Salva"}
          </Button>
        </div>
      </Form>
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
