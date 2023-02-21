export type getModelsType = (token: string) => Promise<Array<{}>>;

export type addFieldType = (
  token: string,
  modelId: number,
  fieldType: number,
  logicalName: string,
  physicalName: string,
  description: string,
  required: boolean
) => Promise<{}>;
