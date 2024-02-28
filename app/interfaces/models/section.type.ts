import type { ModelType } from './model.type';

export interface SectionType {
  id: number;
  logical_name: string;
  physical_name: string;
  created_at: string;
  updated_at: string;
  content: Array<ModelType>;
  section_for: 'model' | 'page';
}
