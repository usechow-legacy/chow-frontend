import { buildApiLink } from "~/constants";
import { ApiKey, ApiKeyEntity, ApiKeyRaw } from "~/lib/entities/api-key.entity";
import { ServiceResponse } from "~/interfaces/core.type";
import logger from "~/utils/logger";

export type GetApiKeysInput = {
  token: string;
  project: string;
};
export type GetApiKeysType = (input: GetApiKeysInput) => Promise<ServiceResponse<Array<ApiKey>>>;
export const getApiKeys: GetApiKeysType = async ({ token, project }) => {
  try {
    const response = await fetch(buildApiLink(`/settings/api-keys/${project}`), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data: Array<ApiKeyRaw> | unknown = await response.json();

    if (response.status === 200) {
      return { success: true, data: (data as Array<ApiKeyRaw>).map((key) => ApiKeyEntity.fromJson(key)) };
    }

    logger.error({ message: `getApiKeys: ${token}`, error: data });
    throw new Error("Failed to fetch API keys");
  } catch (error) {
    logger.error({ message: `getApiKeys: ${token}`, error });
    return { success: false, data: [] };
  }
};

export type CreateApiKeyInput = {
  token: string;
  project: string;
  name: string;
  description: string;
};
export type CreateApiKeyType = (input: CreateApiKeyInput) => Promise<ServiceResponse<ApiKey | undefined>>;
export const createApiKey: CreateApiKeyType = async ({ token, project, name, description }) => {
  try {
    const response = await fetch(buildApiLink(`/settings/api-keys/${project}`), {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, description }),
    });

    const data: ApiKeyRaw | unknown = await response.json();

    if (response.status === 201) {
      return { success: true, data: ApiKeyEntity.fromJson(data as ApiKeyRaw) };
    }

    logger.error({ message: `createApiKey: ${token}`, error: data });
    throw new Error("Failed to create API key");
  } catch (error) {
    logger.error({ message: `createApiKey: ${token}`, error });
    return { success: false, data: undefined };
  }
};

export type UpdateApiKeyInput = {
  token: string;
  project: string;
  apiKeyId: string;
  name: string;
  description: string;
};
export type UpdateApiKeyType = (input: UpdateApiKeyInput) => Promise<ServiceResponse<ApiKey | undefined>>;
export const updateApiKey: UpdateApiKeyType = async ({ token, project, apiKeyId, name, description }) => {
  try {
    const response = await fetch(buildApiLink(`/settings/api-keys/${project}/${apiKeyId}`), {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, description }),
    });

    const data: ApiKeyRaw | unknown = await response.json();

    if (response.status === 200) {
      return { success: true, data: ApiKeyEntity.fromJson(data as ApiKeyRaw) };
    }

    logger.error({ message: `updateApiKey: ${token}`, error: data });
    throw new Error("Failed to update API key");
  } catch (error) {
    logger.error({ message: `updateApiKey: ${token}`, error });
    return { success: false, data: undefined };
  }
};

export type DeleteApiKeyInput = {
  token: string;
  project: string;
  key: string;
};
export type DeleteApiKeyType = (input: DeleteApiKeyInput) => Promise<ServiceResponse<undefined>>;
export const deleteApiKey: DeleteApiKeyType = async ({ token, project, key }) => {
  try {
    const response = await fetch(buildApiLink(`/settings/api-keys/${project}/${key}`), {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (response.status === 204) {
      return { success: true, data: undefined };
    }

    logger.error({ message: `deleteApiKey: ${token}`, error: await response.json() });
    throw new Error("Failed to delete API key");
  } catch (error) {
    logger.error({ message: `deleteApiKey: ${token}`, error });
    return { success: false, data: undefined };
  }
};
