import { Form } from "@remix-run/react";
import { useEffect, useState } from "react";
import type { ModelType } from "~/interfaces/models/model.type";
import Button from "../core/button";
import Actions from "~/constants/actions.constants";
import type { FieldType } from "~/interfaces/fields/field.type";
import FieldSwitch from "./fieldSwitch";
import { SideSheet } from "../core/side-sheet";

type Props = {
  url: string;
  model: ModelType;
  action: Actions.ADD_CONTENT | Actions.EDIT_CONTENT;
  row?: { [key: string]: unknown };
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
};

export default function AddContentSheet({
  url,
  model,
  action,
  row,
  isOpen,
  setIsOpen,
}: Props) {
  const [values, setValues] = useState(getValues(action, model.fields, row));

  useEffect(() => {
    console.log({ url, model, action, isOpen, setIsOpen });
  }, []);

  return (
    <SideSheet isOpen={isOpen} setIsOpen={setIsOpen}>
      <Form method="POST" className="flex flex-col justify-between flex-1">
        <input type="hidden" name="action" value={action} />
        {row && <input type="hidden" name="id" value={row.id as string} />}
        <div className="grid grid-cols-2 gap-x-4 gap-y-4 w-528">
          {model?.fields?.map((field) => (
            <FieldSwitch
              key={field.id}
              field={field}
              values={values}
              setValues={setValues}
              url={url}
              relation={field.relation}
            />
          ))}
        </div>

        <div className="flex flex-row space-x-4">
          <Button className="w-full" variant="secondary">
            Annulla
          </Button>
          <Button className="w-full" type="submit">
            Salva
          </Button>
        </div>
      </Form>
    </SideSheet>
  );
}

const getValues = (
  action: Actions.ADD_CONTENT | Actions.EDIT_CONTENT,
  fields: Array<FieldType> | undefined,
  row: { [key: string]: unknown } | undefined
) => {
  if (!fields || !row) return {};

  let values: { [key: string]: unknown } = {};
  fields.forEach(
    (field) =>
      (values[field.physical_name] =
        action === Actions.EDIT_CONTENT && !!row
          ? row[field.physical_name]
          : "")
  );

  return values;
};
