import type { IField } from "~/interfaces";

type Props = {
  field: IField;
};

export default function Field({ field }: Props) {
  return <div>{field.name}</div>;
}
