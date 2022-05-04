import type IModelField from "./modelField";

type IModel = {
  id: number;
  logic_name: string;
  physic_name: string;
  description: string;
  created_at: string;
  fields?: IModelField[];
};

export default IModel;
