import type { IModel } from "~/interfaces/models";
import ModelField from "./modelField";

type Props = {
  model: IModel;
};

export default function ModelFieldsList({ model }: Props) {
  return (
    <>
      {model.fields?.map((field) => (
        <ModelField key={field.id} field={field} />
      ))}
    </>
  );
}
