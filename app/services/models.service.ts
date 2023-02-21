import { FieldType } from "~/interfaces/models/field.type";

export type getModelsType = (token: string) => Promise<Array<{}>>;

export type addFieldType = (
  token: string,
  modelId: string,
  field: FieldType,
) => Promise<{}>;
