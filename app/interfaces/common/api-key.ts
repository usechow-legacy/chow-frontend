export type ApiKey = {
  id: number;
  key: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
};

export type ApiKeyRaw = {
  id: number;
  api_key: string;
  name: string;
  description: string;
  created_at: string;
  updated_at: string;
};

export class ApiKeyEntity {
  id: number;
  key: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;

  constructor(data: ApiKey) {
    this.id = data.id;
    this.key = data.key;
    this.name = data.name;
    this.description = data.description;
    this.createdAt = new Date(data.createdAt);
    this.updatedAt = new Date(data.updatedAt);
  }

  static fromJson(data: ApiKeyRaw): ApiKeyEntity {
    return {
      id: data.id,
      key: data.api_key,
      name: data.name,
      description: data.description,
      createdAt: new Date(data.created_at),
      updatedAt: new Date(data.updated_at),
    };
  }

  static toJson(data: ApiKey): ApiKeyRaw {
    return {
      id: data.id,
      api_key: data.key,
      name: data.name,
      description: data.description,
      created_at: data.createdAt.toISOString(),
      updated_at: data.updatedAt.toISOString(),
    };
  }
}

export const placeholderData: Array<ApiKey> = [
  {
    id: 1,
    key: "123456789",
    name: "API Key 1",
    description: "This is a description for API Key 1",
    createdAt: new Date("2021-09-01T00:00:00.000Z"),
    updatedAt: new Date("2021-09-01T00:00:00.000Z"),
  },
  {
    id: 2,
    key: "987654321",
    name: "API Key 2",
    description: "This is a description for API Key 2",
    createdAt: new Date("2021-09-01T00:00:00.000Z"),
    updatedAt: new Date("2021-09-01T00:00:00.000Z"),
  },
  {
    id: 3,
    key: "123456789",
    name: "API Key 3",
    description: "This is a description for API Key 3",
    createdAt: new Date("2021-09-01T00:00:00.000Z"),
    updatedAt: new Date("2021-09-01T00:00:00.000Z"),
  },
];
