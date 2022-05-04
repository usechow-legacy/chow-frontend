type IModelField = {
  id: number;
  contentModelFk: number;
  logicName: string;
  physicName: string;
  description: string;
  createdAt: string;
};

export type IModelFieldResponse = {
  id: number;
  content_model_fk: number;
  logic_name: string;
  physic_name: string;
  description: string;
  created_at: string;
};

export default IModelField;
