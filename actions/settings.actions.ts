"use server";

import { ApiKey, ApiKeyEntity, ApiKeyRaw } from "@/lib/entities/api-key.entity";
import { Errors } from "@/lib/enums/errors.enum";
import { logger } from "@/lib/logger";
import { getSession } from "@/lib/session";
import { MutationResponse } from "@/lib/types/mutation-response.type";
import { ServiceResponse } from "@/lib/types/service-response.type";
import { getApiUrl, getErrorData } from "@/lib/utils";
import { revalidatePath, revalidateTag } from "next/cache";

export const getApiKeys: (project: string) => Promise<ServiceResponse<Array<ApiKey>>> = async (project: string) => {
  try {
    const session = await getSession();

    logger.info(
      {
        context: "settings.actions, getApiKeys",
        data: { project },
      },
      "Fetching API keys"
    );
    const response = await fetch(getApiUrl(`/settings/api-keys/${project}`), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
    });

    const body = await response.json();

    if (!response.ok) {
      logger.error(
        {
          context: "settings.actions, getApiKeys",
          data: { status: response.status, body },
        },
        "Failed to fetch API keys"
      );
      throw new Error("Failed to fetch API keys");
    }

    logger.info(
      {
        context: "settings.actions, getApiKeys",
        data: { body },
      },
      "Fetched API keys"
    );

    return { success: true, data: (body as Array<ApiKeyRaw>).map(ApiKeyEntity.fromJson) };
  } catch (error) {
    logger.error(
      {
        context: "settings.actions, getApiKeys",
        error: getErrorData(error),
      },
      "Error fetching API keys"
    );
    return { success: false, message: Errors.SERVER_ERROR };
  }
};

export const createApiKey: (
  projectPhysicalName: string,
  apiKeyName: string,
  apiKeyDescription: string
) => Promise<MutationResponse<"root" | "apikey", ApiKey>> = async (
  projectPhysicalName: string,
  apiKeyName: string,
  apiKeyDescription: string
) => {
  try {
    const session = await getSession();

    logger.info(
      {
        context: "settings.actions, createApiKey",
        data: { projectPhysicalName, apiKeyName, apiKeyDescription },
      },
      "Creating API key"
    );
    const response = await fetch(getApiUrl(`/settings/api-keys/${projectPhysicalName}`), {
      method: "POST",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name: apiKeyName, description: apiKeyDescription }),
    });

    const data: ApiKeyRaw | unknown = await response.json();

    if (response.status === 201) {
      logger.info(
        {
          context: "settings.actions, createApiKey",
          data: { status: response.status, body: data },
        },
        "Created API key"
      );
      revalidateTag("settings");
      return { success: true, data: ApiKeyEntity.fromJson(data as ApiKeyRaw) };
    }

    logger.error(
      {
        context: "settings.actions, createApiKey",
        data: { status: response.status, data },
      },
      "Failed to create API key"
    );
    throw new Error("Failed to create API key");
  } catch (error) {
    logger.error(
      {
        context: "settings.actions, createApiKey",
        error: getErrorData(error),
      },
      "Error creating API key"
    );
    return { success: false, message: Errors.SERVER_ERROR };
  }
};

export const deleteApiKey: (
  projectPhysicalName: string,
  apiKeyId: number
) => Promise<MutationResponse<"root" | "apikey">> = async (projectPhysicalName: string, apiKeyId: number) => {
  try {
    const session = await getSession();

    logger.info(
      {
        context: "settings.actions, deleteApiKey",
        data: { projectPhysicalName, apiKeyId },
      },
      "Deleting API key"
    );
    const response = await fetch(getApiUrl(`/settings/api-keys/${projectPhysicalName}/${apiKeyId}`), {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
    });

    if (response.status === 204) {
      logger.info(
        {
          context: "settings.actions, deleteApiKey",
          data: { status: response.status },
        },
        "Deleted API key"
      );
      revalidatePath(`/${projectPhysicalName}/settings`);
      return { success: true, data: undefined };
    }

    logger.error(
      {
        context: "settings.actions, deleteApiKey",
        data: { status: response.status },
      },
      "Failed to delete API key"
    );
    throw new Error("Failed to delete API key");
  } catch (error) {
    logger.error(
      {
        context: "settings.actions, deleteApiKey",
        error: getErrorData(error),
      },
      "Error deleting API key"
    );
    return { success: false, message: Errors.SERVER_ERROR };
  }
};

export const updateApiKey: (
  projectPhysicalName: string,
  apiKeyId: number,
  apiKeyName: string,
  apiKeyDescription: string
) => Promise<MutationResponse<"root" | "apikey", ApiKey>> = async (
  projectPhysicalName: string,
  apiKeyId: number,
  apiKeyName: string,
  apiKeyDescription: string
) => {
  try {
    const session = await getSession();

    logger.info(
      {
        context: "settings.actions, updateApiKey",
        data: { projectPhysicalName, apiKeyId, apiKeyName, apiKeyDescription },
      },
      "Updating API key"
    );
    const response = await fetch(getApiUrl(`/settings/api-keys/${projectPhysicalName}/${apiKeyId}`), {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name: apiKeyName, description: apiKeyDescription }),
    });

    const data: ApiKeyRaw | unknown = await response.json();

    if (response.status === 200) {
      logger.info(
        {
          context: "settings.actions, updateApiKey",
          data: { status: response.status, body: data },
        },
        "Updated API key"
      );
      revalidateTag("media");
      return { success: true, data: ApiKeyEntity.fromJson(data as ApiKeyRaw) };
    }

    logger.error(
      {
        context: "settings.actions, updateApiKey",
        data: { status: response.status, data },
      },
      "Failed to update API key"
    );

    throw new Error("Failed to update API key");
  } catch (error) {
    logger.error(
      {
        context: "settings.actions, updateApiKey",
        error: getErrorData(error),
      },
      "Error updating API key"
    );
    return { success: false, message: Errors.SERVER_ERROR };
  }
};
