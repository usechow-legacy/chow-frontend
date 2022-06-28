import type { FieldType } from "./modelField";

export type ModelType = {
  id: number;
  logical_name: string;
  physical_name: string;
  description: string;
  created_at: string;
  updated_at: string;
  fields: FieldType[];
};
