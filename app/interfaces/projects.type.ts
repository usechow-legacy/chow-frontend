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
  logo: string;
  admins: Admin[];
};
