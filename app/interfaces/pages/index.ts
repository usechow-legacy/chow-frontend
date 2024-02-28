import { FieldType } from '../fields/field.type';

export interface Page {
  id: number;
  logical_name: string;
  physical_name: string;
  description: string;
  section_id: number;
  created_at: string;
  updated_at: string;
  fields?: FieldType[];
}
