import type { Admin } from "./users.type";

export interface ProjectRawType {
  id: number;
  logical_name: string;
  physical_name: string;
  logo: string;
  admins: Admin[];
}

export type ProjectType = {
  id: number;
  logicalName: string;
  physicalName: string;
  logo: LogoType;
  admins: Admin[];
};

export type LogoType = {
  id: number;
  name: string;
  path: string;
  created_at: string;
  updated_at: string;
};
