import type { FieldType } from "../fields/field.type";

export type ModelType = {
  id: number;
  logical_name: string;
  physical_name: string;
  description: string;
  section_id: number;
  fields?: FieldType[];
  created_at: string;
  updated_at: string;
};
