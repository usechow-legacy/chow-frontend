export type ProjectRaw = {
  id: number;
  logical_name: string;
  physical_name: string;
  active: boolean;
  logo?: {
    id: number;
    name: string;
    path: string;
  };
  admins: Array<{
    id: number;
    firstname: string;
    lastname: string;
    email: string;
  }>;
};

export type Project = {
  id: number;
  logicalName: string;
  physicalName: string;
  active: boolean;
  logo?: {
    id: number;
    name: string;
    path: string;
  };
  admins: Array<{
    id: number;
    firstname: string;
    lastname: string;
    email: string;
  }>;
};

export default class ProjectEntity {
  readonly id: number;
  readonly logicalName: string;
  readonly physicalName: string;
  readonly active: boolean;
  readonly logo?: {
    id: number;
    name: string;
    path: string;
  };
  readonly admins: Array<{
    id: number;
    firstname: string;
    lastname: string;
    email: string;
  }>;

  constructor(entity: ProjectEntity) {
    this.id = entity.id;
    this.logicalName = entity.logicalName;
    this.physicalName = entity.physicalName;
    this.active = entity.active;
    this.logo = entity.logo;
    this.admins = entity.admins;
  }

  static fromJson(entity: ProjectRaw): Project {
    return {
      id: entity.id,
      logicalName: entity.logical_name,
      physicalName: entity.physical_name,
      active: entity.active,
      logo: entity.logo && {
        id: entity.logo.id,
        name: entity.logo.name,
        path: entity.logo.path,
      },
      admins: entity.admins.map((admin) => ({
        id: admin.id,
        firstname: admin.firstname,
        lastname: admin.lastname,
        email: admin.email,
      })),
    };
  }

  static toJson(entity: Project): ProjectRaw {
    return {
      id: entity.id,
      logical_name: entity.logicalName,
      physical_name: entity.physicalName,
      active: entity.active,
      logo: entity.logo && {
        id: entity.logo.id,
        name: entity.logo.name,
        path: entity.logo.path,
      },
      admins: entity.admins.map((admin) => ({
        id: admin.id,
        firstname: admin.firstname,
        lastname: admin.lastname,
        email: admin.email,
      })),
    };
  }
}
