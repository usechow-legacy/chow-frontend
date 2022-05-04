import type IModelField from "./modelField";
import type { IModelFieldResponse } from "./modelField";

type IModel = {
  id: number;
  logicName: string;
  physicName: string;
  description: string;
  createdAt: string;
  fields?: IModelField[];
};

export type IModelResponse = {
  id: number;
  logic_name: string;
  physic_name: string;
  description: string;
  created_at: string;
  fields: IModelFieldResponse[];
};

export default IModel;
