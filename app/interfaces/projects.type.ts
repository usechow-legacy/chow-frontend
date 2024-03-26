import type { Admin } from "./users.type";

export interface ProjectRawType {
  id: number;
  logical_name: string;
  physical_name: string;
  api_key?: string;
  logo: LogoType;
  admins: Admin[];
  active: boolean;
}

export type ProjectType = {
  id: number;
  logicalName: string;
  physicalName: string;
  apiKey?: string;
  logo: LogoType;
  admins: Admin[];
  active: boolean;
};

export type LogoType = {
  id: number;
  name: string;
  path: string;
  created_at: string;
  updated_at: string;
};
