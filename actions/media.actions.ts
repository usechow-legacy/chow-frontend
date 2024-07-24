"use server";
import { MutationResponse } from "@/lib/types/mutation-response.type";
import { ServiceResponse } from "@/lib/types/service-response.type";
import MediaEntity, { Media, MediaRaw } from "@/lib/entities/media.entity";
import { getSession } from "@/lib/session";
import { Errors } from "@/lib/enums/errors.enum";
import { redirect } from "next/navigation";

export const getMedia: (
  projectPhysicalName: string
) => Promise<ServiceResponse<Array<Media>>> = async (
  projectPhysicalName: string
) => {
  const session = await getSession();

  if (!session) {
    throw new Error("User not authenticated");
  }
  try {
    const projResponse = await fetch(
      `http://localhost:8080/v1/projects/${projectPhysicalName}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${session.accessToken}`,
        },
        cache: "no-store",
      }
    );

    const apiKey = (await projResponse.json()).api_key;

    const response = await fetch("http://localhost:8080/v1/media", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        "x-api-key": apiKey,
      },
      cache: "no-store",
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
) => Promise<MutationResponse<"root" | "file">> = async (
  projectPhysicalName: string,
  data: FormData
) => {
  const session = await getSession();

  if (!session) {
    throw new Error("User not authenticated");
  }

  try {
    const projResponse = await fetch(
      `http://localhost:8080/v1/projects/${projectPhysicalName}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${session.accessToken}`,
        },
        cache: "no-store",
      }
    );

    const apiKey = (await projResponse.json()).api_key;
    const file = data.get("file") as File;

    const response = await fetch("http://localhost:8080/v1/media/internal", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.accessToken}`,
        "x-api-key": apiKey,
      },
      body: JSON.stringify({
        name: file.name as string,
        filename: file.name as string,
        description: "description" as string,
        size: file.size as number,
      }),
    });

    const body = (await response.json()) as { url: string };
    console.log(body);

    const upload = await fetch(body.url, {
      method: "PUT",
      body: file,
    });

    if (!upload.ok) {
      throw new Error("Failed to upload file");
    }
  } catch (error) {
    return { success: false, message: Errors.SERVER_ERROR };
  }
  redirect(`/${projectPhysicalName}/media`);
};
