import { buildApiLink } from "~/constants";
import { ApiKey, ApiKeyEntity, ApiKeyRaw } from "~/interfaces/common/api-key";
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
