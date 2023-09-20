import { Form, useNavigate, useSearchParams } from "@remix-run/react";
import { useEffect, useState } from "react";
import type { ModelType } from "~/interfaces/models/model.type";
import Button from "../core/button";
import Actions from "~/constants/actions.constants";
import type { FieldType } from "~/interfaces/fields/field.type";
import FieldSwitch from "./fieldSwitch";
import { HiXMark } from "react-icons/hi2";
import RichTextDialog from "./richText/richTextDialog";

type Props = {
  url: string;
  model: ModelType;
  action: Actions.ADD_CONTENT | Actions.EDIT_CONTENT;
  row?: { [key: string]: unknown };
};

export default function AddContentSheet({ url, model, action, row }: Props) {
  const [isShowing, setIsShowing] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [values, setValues] = useState(getValues(action, model.fields, row));

  useEffect(() => {
    setIsShowing(true);
  }, []);

  function closeModalClickingOutside(
    event: React.MouseEvent<HTMLDivElement> | undefined
  ) {
    if (event && event.target === event.currentTarget) {
      closeModal();
    }
  }

  function closeModal() {
    setIsShowing(false);
    setTimeout(() => navigate(url), 300);
  }

  return (
    <div
      className={`transition-opacity ease-in-out absolute top-0 bottom-0 left-0 right-0 duration-150 bg-black bg-opacity-25 cursor-pointer ${
        isShowing ? "opacity-100" : "opacity-0"
      }`}
      onClick={closeModalClickingOutside}
    >
      <div
        className={`cursor-default transition-transform ease-in-out flex flex-col duration-300 absolute bg-white h-screen right-0 top-0 p-4 space-y-6 ${
          isShowing ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-row items-center justify-between">
          <h3 className="text-lg font-medium leading-6 text-gray-900">
            {model.logical_name}
          </h3>
          <HiXMark
            className="cursor-pointer stroke-1"
            onClick={() => closeModal()}
          />
        </div>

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
      </div>

      {searchParams.get(Actions.OPEN_RICH_TEXT_EDITOR) && (
        <RichTextDialog url={url} />
      )}
    </div>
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
