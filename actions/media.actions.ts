"use server";

import MediaEntity, { Media, MediaRaw } from "@/lib/entities/media.entity";
import { Errors } from "@/lib/enums/errors.enum";
import { getSession } from "@/lib/session";
import { MutationResponse } from "@/lib/types/mutation-response.type";
import { ServiceResponse } from "@/lib/types/service-response.type";
import { getApiUrl } from "@/lib/utils";
import { revalidateTag } from "next/cache";

export const getMedia: (projectPhysicalName: string) => Promise<ServiceResponse<Array<Media>>> = async (
  projectPhysicalName: string
) => {
  const session = await getSession();

  if (!session) {
    throw new Error("User not authenticated");
  }
  try {
    // TODO: Get API Key from cookies
    const projResponse = await fetch(getApiUrl(`/projects/${projectPhysicalName}`), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
      cache: "no-store",
    });

    const apiKey = (await projResponse.json()).api_key;

    const response = await fetch(getApiUrl("/media"), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        "x-api-key": apiKey,
      },
      cache: "no-store",
      next: { tags: ["media"] },
    });

    const body = (await response.json()) as Array<MediaRaw>;

    return {
      success: true,
      data: body.map(MediaEntity.fromJson),
    };
  } catch (error) {
    return { success: false, message: Errors.SERVER_ERROR };
  }
};

export const addMedia: (
  projectPhysicalName: string,
  data: FormData
) => Promise<MutationResponse<"root" | "file">> = async (projectPhysicalName: string, data: FormData) => {
  const session = await getSession();

  if (!session) {
    throw new Error("User not authenticated");
  }

  try {
    // TODO: Get API Key from cookies
    const projResponse = await fetch(getApiUrl(`/projects/${projectPhysicalName}`), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
      cache: "no-store",
    });

    const apiKey = (await projResponse.json()).api_key;
    const file = data.get("file") as File;
    const name = data.get("name") as string;
    const description = data.get("description") as string;

    const response = await fetch(getApiUrl("/media/internal"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.accessToken}`,
        "x-api-key": apiKey,
      },
      body: JSON.stringify({
        name: name,
        filename: file.name as string,
        description: description,
        size: file.size as number,
      }),
    });

    const body = (await response.json()) as { url: string };

    const upload = await fetch(body.url, {
      method: "PUT",
      body: file,
    });

    if (!upload.ok) {
      throw new Error("Failed to upload file");
    }

    revalidateTag("media");
    return { success: true, errors: [] };
  } catch (error) {
    return { success: false, message: Errors.SERVER_ERROR };
  }
};

export const updateMedia: (
  projectPhysicalName: string,
  mediaId: number,
  name: string,
  description: string
) => Promise<MutationResponse<"root" | "name" | "description">> = async (
  projectPhysicalName: string,
  mediaId: number,
  name: string,
  description: string
) => {
  const session = await getSession();

  if (!session) {
    throw new Error("User not authenticated");
  }

  try {
    const projResponse = await fetch(getApiUrl(`/projects/${projectPhysicalName}`), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
      cache: "no-store",
    });

    const apiKey = (await projResponse.json()).api_key;

    const response = await fetch(getApiUrl(`/media/${mediaId}`), {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.accessToken}`,
        "x-api-key": apiKey,
      },
      body: JSON.stringify({
        name: name,
        description: description,
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to update media");
    }
    revalidateTag("media");
    return { success: true };
  } catch (error) {
    return { success: false, message: Errors.SERVER_ERROR };
  }
};

export const deleteMedia: (projectPhysicalName: string, mediaId: number) => Promise<MutationResponse<"root">> = async (
  projectPhysicalName: string,
  mediaId: number
) => {
  const session = await getSession();

  if (!session) {
    throw new Error("User not authenticated");
  }

  try {
    const projResponse = await fetch(getApiUrl(`/projects/${projectPhysicalName}`), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
      cache: "no-store",
    });

    const apiKey = (await projResponse.json()).api_key;

    const response = await fetch(getApiUrl(`/media/${mediaId}`), {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        "x-api-key": apiKey,
      },
    });

    if (!response.ok) {
      throw new Error("Failed to delete media");
    }

    revalidateTag("media");
    return { success: true };
  } catch (error) {
    return { success: false, message: Errors.SERVER_ERROR };
  }
};
