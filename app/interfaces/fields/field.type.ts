export type FieldType = {
  id: number;
  logical_name: string;
  physical_name: string;
  description: string;
  type: number;
  model_id?: number;
  page_id?: number;
  required: boolean;
  relation: {
    id: number;
    physical_name: string;
    display_field: string;
    destination_model: number;
    relation_type: string;
  };
  created_at: string;
  updated_at: string;
  placeholder?: string;
  multiple_values?: boolean;
};
