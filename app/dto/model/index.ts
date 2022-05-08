export type CreateModelDto = {
  logic_name: string;
  physic_name: string;
  description: string;
  fields: [];
};

export type CreateModelResponseDto = {
  id: number;
  logic_name: string;
  physic_name: string;
  description: string;
  fields: [];
};
