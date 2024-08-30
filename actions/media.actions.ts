"use server";

import MediaEntity, { Media, MediaRaw } from "@/lib/entities/media.entity";
import { Errors } from "@/lib/enums/errors.enum";
import { logger } from "@/lib/logger";
import { authActionClient } from "@/lib/safe-action";
import { getSession } from "@/lib/session";
import { MutationResponse } from "@/lib/types/mutation-response.type";
import { ServiceResponse } from "@/lib/types/service-response.type";
import { getApiUrl, getErrorData } from "@/lib/utils";
import { updateMediaSchema } from "@/schemas/media.schemas";
import { revalidateTag } from "next/cache";
import * as v from "valibot";

export const getMedia: (projectPhysicalName: string) => Promise<ServiceResponse<Array<Media>>> = async (
  projectPhysicalName: string
) => {
  try {
    const session = await getSession();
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

    if (!response.ok) {
      logger.error(
        { context: "content.actions, getMedia", data: { status: response.status, body } },
        "Failed to fetch media"
      );
      throw new Error("Failed to fetch media");
    }

    return {
      success: true,
      data: body.map(MediaEntity.fromJson),
    };
  } catch (error) {
    logger.error(
      { context: "content.actions, getMedia", data: { projectPhysicalName, error: getErrorData(error) } },
      "Error fetching media"
    );
    return { success: false, message: Errors.SERVER_ERROR };
  }
};

export const addMedia: (
  projectPhysicalName: string,
  data: FormData
) => Promise<MutationResponse<"root" | "file">> = async (projectPhysicalName: string, data: FormData) => {
  try {
    const session = await getSession();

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

    if (!response.ok) {
      logger.error(
        { context: "content.actions, addMedia", data: { status: response.status, body } },
        "Failed to add media"
      );
      throw new Error("Failed to add media");
    }

    const upload = await fetch(body.url, {
      method: "PUT",
      body: file,
    });

    if (!upload.ok) {
      logger.error(
        { context: "content.actions, addMedia", data: { status: upload.status, body } },
        "Failed to upload file"
      );
      throw new Error("Failed to upload file");
    }

    revalidateTag("media");
    return { success: true, errors: [] };
  } catch (error) {
    logger.error(
      { context: "content.actions, addMedia", data: { projectPhysicalName, error: getErrorData(error) } },
      "Error adding media"
    );
    return { success: false, message: Errors.SERVER_ERROR };
  }
};

export const updateMedia = authActionClient
  .metadata({ actionName: "updateMedia", message: "Update media" })
  .schema(updateMediaSchema)
  .bindArgsSchemas<[project: v.StringSchema<string>, media: v.NumberSchema<string>]>([
    v.string("Must provide a project physical name."),
    v.number("Must provide a media ID."),
  ])
  .action(async ({ parsedInput, bindArgsParsedInputs: [project] }) => {
    console.log(parsedInput, project);
  });

// export const updateMedia: (
//   projectPhysicalName: string,
//   mediaId: number,
//   name: string,
//   description: string
// ) => Promise<MutationResponse<"root" | "name" | "description">> = async (
//   projectPhysicalName: string,
//   mediaId: number,
//   name: string,
//   description: string
// ) => {
//   try {
//     const session = await getSession();
//     const projResponse = await fetch(getApiUrl(`/projects/${projectPhysicalName}`), {
//       method: "GET",
//       headers: {
//         Authorization: `Bearer ${session.accessToken}`,
//       },
//       cache: "no-store",
//     });

//     const apiKey = (await projResponse.json()).api_key;

//     const response = await fetch(getApiUrl(`/media/${mediaId}`), {
//       method: "PATCH",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${session.accessToken}`,
//         "x-api-key": apiKey,
//       },
//       body: JSON.stringify({
//         name: name,
//         description: description,
//       }),
//     });
//     const body = await response.json();

//     if (!response.ok) {
//       logger.error(
//         { context: "content.actions, updateMedia", data: { status: response.status, body } },
//         "Failed to update media"
//       );
//       throw new Error("Failed to update media");
//     }

//     revalidateTag("media");
//     return { success: true };
//   } catch (error) {
//     logger.error(
//       { context: "content.actions, updateMedia", data: { projectPhysicalName, error: getErrorData(error) } },
//       "Error updating media"
//     );
//     return { success: false, message: Errors.SERVER_ERROR };
//   }
// };

export const deleteMedia: (projectPhysicalName: string, mediaId: number) => Promise<MutationResponse<"root">> = async (
  projectPhysicalName: string,
  mediaId: number
) => {
  try {
    const session = await getSession();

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
      logger.error(
        { context: "content.actions, deleteMedia", data: { status: response.status } },
        "Failed to delete media"
      );
      throw new Error("Failed to delete media");
    }

    revalidateTag("media");
    return { success: true };
  } catch (error) {
    logger.error(
      { context: "content.actions, deleteMedia", data: { projectPhysicalName, error: getErrorData(error) } },
      "Error deleting media"
    );
    return { success: false, message: Errors.SERVER_ERROR };
  }
};
