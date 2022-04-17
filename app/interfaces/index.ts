export enum FIELD_TYPE {
  ID,
  NUMBER,
  STRING,
  EMAIL,
  FILE,
}

export type IField = {
  id: string;
  name: string;
  type: FIELD_TYPE;
};

export type IModel = {
  name: string;
  fields: IField[];
};
