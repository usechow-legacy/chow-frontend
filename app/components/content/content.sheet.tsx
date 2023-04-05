import { useNavigate } from "@remix-run/react";
import { useEffect, useState } from "react";
import type { ModelType } from "~/interfaces/models/model.type";
import Button from "../core/button";
import Actions from "~/constants/actions.constants";
import type { FieldType } from "~/interfaces/models/field.type";
import FieldSwitch from "./fieldSwitch";
import { HiXMark } from "react-icons/hi2";

type Props = {
  url: string;
  model: ModelType;
  action: Actions.ADD_CONTENT | Actions.EDIT_CONTENT;
  row?: { [key: string]: unknown };
};

export default function AddContentSheet({ url, model, action, row }: Props) {
  const [isShowing, setIsShowing] = useState(false);
  const navigate = useNavigate();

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
            Aggiungi un nuovo campo
          </h3>
          <HiXMark
            className="cursor-pointer stroke-1"
            onClick={() => closeModal()}
          />
        </div>

        <div className="flex flex-col justify-between flex-1">
          <div className="grid grid-cols-2 gap-x-4 gap-y-4">
            {model?.fields?.map((field) => (
              <div key={field.id}>
                <FieldSwitch field={field} values={values} />
                {/* <div className="w-60">
                  <Input
                    label={field.logical_name}
                    type="text"
                    name={field.physical_name}
                    placeholder={field.logical_name}
                    value={values[field.physical_name] as string}
                    setValue={() => {}}
                  />
                </div> */}
              </div>
            ))}
          </div>

          <div className="flex flex-row space-x-4">
            <Button className="w-full" variant="secondary">
              Annulla
            </Button>
            <Button className="w-full">Salva</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

const getValues = (
  action: Actions.ADD_CONTENT | Actions.EDIT_CONTENT,
  fields: Array<FieldType> | undefined,
  row: { [key: string]: unknown } | undefined
) => {
  if (!fields || !row) return {};
  console.log({ action, fields, row });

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
