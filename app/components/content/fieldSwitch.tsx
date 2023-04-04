import { FieldTypes } from "~/data/fields.data";
import type { FieldType } from "~/interfaces/models/field.type";
import Input from "../core/input";

type Props = {
  field: FieldType;
  values: { [key: string]: unknown };
};

export default function FieldSwitch({ field, values }: Props) {
  console.log(field);

  switch (field.type) {
    case FieldTypes.TEXT:
      return (
        <div className="w-60">
          <Input
            label={field.logical_name}
            type="text"
            name={field.physical_name}
            placeholder={field.logical_name}
            value={values[field.physical_name] as string}
            setValue={() => {}}
          />
        </div>
      );

    case FieldTypes.MEDIA:
      return <div>ciao</div>;

    default:
      return <div>Non supportato</div>;
  }
}
