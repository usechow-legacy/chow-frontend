import type { ModelType } from "~/interfaces/models/model";
import ModelField from "./modelField";

type Props = {
  model: ModelType;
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
