"use server";

import ModelEntity, { Model, ModelRaw } from "@/lib/entities/model.entity";
import { logger } from "@/lib/logger";
import { ActionError, authActionClient } from "@/lib/safe-action";
import { getSession } from "@/lib/session";
import { MutationResponse } from "@/lib/types/mutation-response.type";
import { ServiceResponse } from "@/lib/types/service-response.type";
import { filterObjectUndefinedValues, getApiUrl, getErrorData } from "@/lib/utils";
import { revalidateTag } from "next/cache";
import { z } from "zod";

export async function getModels(project: string): Promise<ServiceResponse<Array<Model>>> {
  try {
    const session = await getSession();

    logger.info({ context: "content.actions, getModels", data: { project } }, "Fetching models");
    const response = await fetch(getApiUrl(`/models`), {
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        project,
      },
      cache: "no-store",
      next: { tags: ["models"] },
    });

    const body = await response.json();

    if (!response.ok) {
      logger.error(
        { context: "content.actions, getModels", data: { status: response.status, body } },
        "Failed to fetch models"
      );
      throw new Error("Failed to fetch models");
    }

    const data = (body as Array<ModelRaw>).map((model) => ModelEntity.fromJson(model));

    logger.info({ context: "content.actions, getModels", data }, "Fetched models");
    return { success: true, data };
  } catch (error) {
    logger.error({ context: "content.actions, getModels", error: getErrorData(error) }, "Error fetching models");
    return { success: false };
  }
}

export async function getModelByPhysicalName(project: string, model: string): Promise<ServiceResponse<Model>> {
  try {
    const session = await getSession();

    logger.info(
      { context: "content.actions, getModelByPhysicalName", data: { project, model } },
      "Fetching model by physical name"
    );
    const response = await fetch(getApiUrl(`/models/${model}`), {
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        project,
      },
      next: {
        tags: ["models"],
      },
    });
    const body = (await response.json()) as ModelRaw;

    if (!response.ok) {
      logger.error(
        { context: "content.actions, getModelByPhysicalName", data: { status: response.status, body } },
        "Failed to fetch model by physical name"
      );
      throw new Error("Failed to fetch model");
    }

    logger.info(
      { context: "content.actions, getModelByPhysicalName", data: { body } },
      "Fetched model by physical name"
    );
    return { success: true, data: ModelEntity.fromJson(body) };
  } catch (error) {
    return { success: false };
  }
}

export async function addModel({
  project,
  physicalName,
  logicalName,
  description,
  section,
}: {
  project: string;
  physicalName: string;
  logicalName: string;
  description: string;
  section: number;
}): Promise<MutationResponse<"root" | "physicalName", { physicalName: string }>> {
  try {
    const session = await getSession();

    logger.info(
      { context: "content.actions, addModel", data: { project, physicalName, logicalName, description, section } },
      "Adding model"
    );
    const response = await fetch(getApiUrl(`/models`), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.accessToken}`,
        project,
      },
      body: JSON.stringify({
        physical_name: physicalName,
        logical_name: logicalName,
        description,
        section_id: section,
      }),
    });

    const body = await response.json();

    if (response.status === 409) {
      logger.debug(
        { context: "content.actions, addModel", data: { status: response.status, body } },
        "Model with this identifier already exists"
      );
      return {
        success: false,
        errors: [{ field: "physicalName", message: "A model with this identifier already exists." }],
      };
    }

    if (!response.ok) {
      logger.error(
        { context: "content.actions, addModel", data: { status: response.status, body } },
        "Failed to add model"
      );
      throw new Error(body);
    }

    logger.info({ context: "content.actions, addModel", data: { body } }, "Added model");
    revalidateTag("models");
    return { success: true, data: { physicalName: body.physical_name } };
  } catch (error) {
    logger.error({ context: "content.actions, addModel", error: getErrorData(error) }, "Error adding model");
    return { success: false, errors: [{ field: "root", message: "An error has occured, please try again." }] };
  }
}

export async function updateModel(
  project: string,
  model: string,
  { name, description, section }: { name?: string; description?: string; section?: number }
): Promise<MutationResponse<"root">> {
  try {
    const session = await getSession();

    logger.info(
      { context: "content.actions, updateModel", data: { project, model, name, description, section } },
      "Updating model"
    );
    const response = await fetch(getApiUrl(`/models/${model}`), {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.accessToken}`,
        project,
      },
      body: JSON.stringify(
        filterObjectUndefinedValues({
          logical_name: name || null,
          description: description || null,
          section_id: section || null,
        })
      ),
    });
    const body = await response.json();

    if (!response.ok) {
      logger.error(
        { context: "content.actions, updateModel", data: { status: response.status, body } },
        "Failed to update model"
      );
      throw new Error("Failed to update model");
    }

    logger.info({ context: "content.actions, updateModel", data: { body } }, "Updated model");
    revalidateTag("models");
    return { success: true };
  } catch (error) {
    logger.error({ context: "content.actions, updateModel", error: getErrorData(error) }, "Error updating model");
    return { success: false, errors: [{ field: "root", message: "An error has occured, please try again." }] };
  }
}

export async function deleteModel(project: string, model: string): Promise<MutationResponse<"root">> {
  try {
    const session = await getSession();

    logger.info({ context: "content.actions, deleteModel", data: { project, model } }, "Deleting model");
    const response = await fetch(getApiUrl(`/models/${model}`), {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        project,
      },
    });
    const body = await response.json();

    if (!response.ok) {
      logger.error(
        { context: "content.actions, deleteModel", data: { status: response.status, body } },
        "Failed to delete model"
      );
      throw new Error("Failed to delete model");
    }

    logger.info({ context: "content.actions, deleteModel", data: { body } }, "Deleted model");
    revalidateTag("models");
    return { success: true };
  } catch (error) {
    logger.error({ context: "content.actions, deleteModel", error: getErrorData(error) }, "Error deleting model");
    return { success: false };
  }
}

export const updateModelSection = authActionClient
  .metadata({ actionName: "updateModelSection", message: "Updating model section" })
  .schema(z.object({ project: z.string(), model: z.string(), section: z.number() }))
  .action(async ({ parsedInput: { project, model, section }, ctx: { token } }) => {
    const response = await fetch(getApiUrl(`/models/${model}`), {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        project,
      },
      body: JSON.stringify({ section_id: section }),
    });

    const body = await response.json();

    if (response.status !== 200) {
      throw new ActionError("Failed to update model section", body);
    }

    revalidateTag("sections");
    return body;
  });
