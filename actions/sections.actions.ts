"use server";

import SectionEntity, { Section, SectionRaw } from "@/lib/entities/section.entity";
import { Errors } from "@/lib/enums/errors.enum";
import { logger } from "@/lib/logger";
import { ActionError, authActionClient } from "@/lib/safe-action";
import { getSession } from "@/lib/session";
import { MutationResponse } from "@/lib/types/mutation-response.type";
import { ServiceResponse } from "@/lib/types/service-response.type";
import { getApiUrl, getErrorData } from "@/lib/utils";
import { revalidateTag } from "next/cache";
import { z } from "zod";

export const getSections: (project: string) => Promise<ServiceResponse<Array<Section>>> = async (project) => {
  try {
    const session = await getSession();

    logger.info({ context: "content.actions, getSections", data: { project } }, "Fetching sections");
    const response = await fetch(getApiUrl(`/sections/${project}`), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
      cache: "no-store",
      next: { tags: ["sections", "models"] },
    });

    const body = await response.json();
    if (!response.ok) {
      logger.error(
        { context: "content.actions, getSections", data: { status: response.status, body } },
        "Failed to fetch sections"
      );
      throw new Error(body.message);
    }

    const data = (body as Array<SectionRaw>).map((section) => SectionEntity.fromJson(section));

    logger.info({ context: "content.actions, getSections", data }, "Fetched sections");
    return {
      success: true,
      data,
    };
  } catch (error) {
    logger.error({ context: "content.actions, getSections", error: getErrorData(error) }, "Error fetching sections");
    return { success: false, message: Errors.SERVER_ERROR };
  }
};

export const addSection: (
  project: string,
  logicalName: string,
  physicalName: string
) => Promise<MutationResponse<"root", Section>> = async (project, logicalName, physicalName) => {
  try {
    const session = await getSession();

    logger.info(
      {
        context: "content.actions, addSection",
        data: { user: session.user.id, project, logicalName, physicalName },
      },
      "Adding section"
    );
    const response = await fetch(getApiUrl(`/sections`), {
      method: "POST",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        "Content-Type": "application/json",
        project,
      },
      body: JSON.stringify({ logical_name: logicalName, physical_name: physicalName, section_for: "model" }),
    });

    const body = await response.json();

    if (!response.ok) {
      logger.error(
        { context: "content.actions, addSection", data: { status: response.status, body } },
        "Failed to add section"
      );
      throw new Error("Failed to add section");
    }

    logger.info({ context: "content.actions, addSection", data: { body } }, "Section added successfully");
    revalidateTag("sections");
    return { success: true, data: SectionEntity.fromJson(body.data) };
  } catch (error) {
    logger.error({ context: "content.actions, addSection", error: getErrorData(error) }, "Error adding section");
    return { success: false, errors: [{ field: "root", message: "An error occured, try again later." }] };
  }
};

export const updateSection: (project: string, id: number, name: string) => Promise<MutationResponse<"root">> = async (
  project,
  id,
  name
) => {
  try {
    const session = await getSession();

    logger.info(
      { context: "content.actions, updateSection", data: { user: session.user.id, project, id, name } },
      "Updating section"
    );
    const response = await fetch(getApiUrl(`/sections/${project}/${id}`), {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ logical_name: name }),
    });

    const body = await response.json();

    if (!response.ok) {
      logger.error(
        { context: "content.actions, updateSection", data: { status: response.status, body } },
        "Failed section update"
      );
      throw new Error("Failed to update section");
    }

    logger.info({ context: "content.actions, updateSection", data: { body } }, "Section updated successfully");
    revalidateTag("sections");
    return { success: true };
  } catch (error) {
    logger.error({ context: "content.actions, updateSection", error: getErrorData(error) }, "Error updating section");
    return { success: false };
  }
};

export const deleteSection: (project: string, id: number) => Promise<MutationResponse<"root">> = async (
  project,
  id
) => {
  try {
    const session = await getSession();

    logger.info(
      { context: "content.actions, deleteSection", data: { user: session.user.id, project, id } },
      "Deleting section"
    );
    const response = await fetch(getApiUrl(`/sections/${project}/${id}`), {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
    });

    const body = await response.json();

    if (!response.ok) {
      logger.error(
        { context: "content.actions, deleteSection", data: { status: response.status, body } },
        "Failed to delete section"
      );
      throw new Error("Failed to delete section");
    }

    revalidateTag("sections");
    return { success: true };
  } catch (error) {
    logger.error({ context: "content.actions, deleteSection", error: getErrorData(error) }, "Error deleting section");
    return { success: false };
  }
};

export const createSection = authActionClient
  .metadata({
    actionName: "createSection",
    message: "Create section",
  })
  .schema(
    z.object({
      project: z.string(),
      logicalName: z.string(),
      physicalName: z.string(),
      sectionFor: z.union([z.literal("model"), z.literal("page")]),
    })
  )
  .action(async ({ parsedInput: { project, logicalName, physicalName, sectionFor }, ctx: { token } }) => {
    const response = await fetch(getApiUrl(`/sections/${project}`), {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ logical_name: logicalName, physical_name: physicalName, section_for: sectionFor }),
    });

    const body = await response.json();

    if (response.status === 409) {
      throw new ActionError("A section with this name already exists", body);
    }

    if (response.status !== 201) {
      throw new ActionError("Failed to create section", body);
    }

    revalidateTag("sections");
    return SectionEntity.fromJson(body as SectionRaw);
  });
