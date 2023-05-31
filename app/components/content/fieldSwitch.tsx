import type { Dispatch, SetStateAction } from "react";
import { FieldTypes } from "~/data/fields.data";
import type { FieldType } from "~/interfaces/models/field.type";
import Input from "../core/input";
import FileInput from "../core/fileinput";
import Select from "../core/select";

type Props = {
  url: string;
  field: FieldType;
  values: { [key: string]: unknown };
  setValues: Dispatch<SetStateAction<{ [key: string]: unknown }>>;
};

export default function FieldSwitch({ url, field, values, setValues }: Props) {
  switch (field.type) {
    case FieldTypes.TEXT:
      return (
        <div className="w-64">
          <Input
            label={field.logical_name}
            type="text"
            name={field.physical_name}
            placeholder={field.logical_name}
            value={values[field.physical_name] as string}
            setValue={(value) => {
              setValues({
                ...values,
                [field.physical_name]: value,
              });
            }}
          />
        </div>
      );

    case FieldTypes.MEDIA:
      return (
        <div className="col-span-2">
          <input
            type="hidden"
            name={field.physical_name}
            value={values[field.physical_name] as string}
          />
          <FileInput
            label={field.logical_name}
            name={field.physical_name}
            url={url}
            setValue={(value) => {
              setValues({
                ...values,
                [field.physical_name]: value ? value.id : undefined,
              });
            }}
          />
        </div>
      );

    // aggiungere select dei dati
    case FieldTypes.RELATION: {
      return (
        <div>
          <input
            type="hidden"
            name={field.physical_name}
            value={values[field.physical_name] as string}
          />
          <Select
            label={field.logical_name}
            selected={values[field.physical_name] as number}
            relationFieldId={field.id}
            setSelected={(value) => {
              setValues({ ...values, [field.physical_name]: value });
            }}
          />
        </div>
      );
    }

    default:
      return <div>Non supportato</div>;
  }
}
