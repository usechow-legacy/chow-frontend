"use server";

import { ApiKey, ApiKeyEntity, ApiKeyRaw } from "@/lib/entities/api-key.entity";
import { Errors } from "@/lib/enums/errors.enum";
import { getSession } from "@/lib/session";
import { MutationResponse } from "@/lib/types/mutation-response.type";
import { ServiceResponse } from "@/lib/types/service-response.type";
import { getApiUrl } from "@/lib/utils";
import { revalidatePath, revalidateTag } from "next/cache";

export const getApiKeys: (project: string) => Promise<ServiceResponse<Array<ApiKey>>> = async (project: string) => {
  const session = await getSession();

  if (!session) {
    throw new Error("User not authenticated");
  }

  try {
    const response = await fetch(getApiUrl(`/settings/api-keys/${project}`), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
    });

    const body = await response.json();

    if (!response.ok) {
      throw new Error("Failed to fetch API keys");
    }

    return { success: true, data: (body as Array<ApiKeyRaw>).map(ApiKeyEntity.fromJson) };
  } catch {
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
  const session = await getSession();

  if (!session) {
    throw new Error("User not authenticated");
  }

  try {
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
      revalidateTag("settings");
      return { success: true, data: ApiKeyEntity.fromJson(data as ApiKeyRaw) };
    }

    throw new Error("Failed to create API key");
  } catch (error) {
    return { success: false, message: Errors.SERVER_ERROR };
  }
};

export const deleteApiKey: (
  projectPhysicalName: string,
  apiKeyId: number
) => Promise<MutationResponse<"root" | "apikey">> = async (projectPhysicalName: string, apiKeyId: number) => {
  const session = await getSession();

  if (!session) {
    throw new Error("User not authenticated");
  }

  try {
    const response = await fetch(getApiUrl(`/settings/api-keys/${projectPhysicalName}/${apiKeyId}`), {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
    });

    console.log(await response.json());

    if (response.status === 204) {
      revalidatePath(`/${projectPhysicalName}/settings`);
      return { success: true, data: undefined };
    }

    throw new Error("Failed to delete API key");
  } catch {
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
  const session = await getSession();

  if (!session) {
    throw new Error("User not authenticated");
  }

  try {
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
      revalidateTag("media");
      return { success: true, data: ApiKeyEntity.fromJson(data as ApiKeyRaw) };
    }

    throw new Error("Failed to update API key");
  } catch (error) {
    return { success: false, message: Errors.SERVER_ERROR };
  }
};
