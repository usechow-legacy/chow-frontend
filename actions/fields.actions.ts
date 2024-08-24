"use server";

import ModelEntity from "@/lib/entities/model.entity";
import { FieldType } from "@/lib/enums/field-type.enum";
import { RelationType } from "@/lib/enums/relation-type.enum";
import { logger } from "@/lib/logger";
import { getSession } from "@/lib/session";
import { MutationResponse } from "@/lib/types/mutation-response.type";
import { getApiUrl, getErrorData } from "@/lib/utils";
import { revalidateTag } from "next/cache";

export async function addField({
  project,
  model,
  type,
  logicalName,
  physicalName,
  description,
  placeholder,
  isDecimal,
  isMultiple,
  destinationModel,
  displayField,
  relationType,
}: {
  project: string;
  model: string;
  type: FieldType;
  logicalName: string;
  physicalName: string;
  description: string;
  placeholder?: string | null;
  isDecimal?: boolean;
  isMultiple?: boolean;
  destinationModel?: string | null;
  displayField?: string | null;
  relationType?: RelationType | null;
}): Promise<MutationResponse<"root">> {
  try {
    const session = await getSession();

    const modelResponse = await fetch(getApiUrl(`/models/${model}`), {
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        project,
      },
    });

    if (!modelResponse.ok) {
      throw new Error("Failed to fetch model");
    }

    const modelBody = ModelEntity.fromJson(await modelResponse.json());

    logger.info(
      {
        context: "fields.actions, addField",
        data: {
          project,
          model,
          type,
          logicalName,
          physicalName,
          description,
          placeholder,
          isDecimal,
          isMultiple,
          destinationModel,
          displayField,
          relationType,
        },
      },
      "Adding field"
    );

    const response = await fetch(getApiUrl("/models/fields"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.accessToken}`,
        project,
      },
      body: JSON.stringify({
        model_id: modelBody.id,
        type_id: isDecimal ? FieldType.DECIMAL_NUMBER : type,
        logical_name: logicalName,
        physical_name: physicalName,
        description,
        placeholder,
        required: true,
        multiple_values: isMultiple,
        destination_model: destinationModel,
        display_field: displayField,
        relation_type: relationType,
      }),
    });

    const body = await response.json();

    if (!response.ok) {
      logger.error(
        { context: "fields.actions, addField", data: { status: response.status, body } },
        "Failed to add field"
      );
      throw new Error("Failed to add field");
    }

    logger.info({ context: "fields.actions, addField", data: { body } }, "Field added successfully");

    revalidateTag("models");
    return { success: true };
  } catch (error) {
    logger.error({ context: "fields.actions, addField", error: getErrorData(error) }, "Error adding field");
    return { success: false, errors: [{ field: "root", message: "An error has occured, please try again" }] };
  }
}

export async function deleteField(project: string, model: string, field: string): Promise<MutationResponse<"root">> {
  try {
    const session = await getSession();

    logger.info(
      {
        context: "fields.actions, deleteField",
        data: { project, model, field },
      },
      "Deleting field"
    );
    const response = await fetch(getApiUrl(`/models/${model}/fields/${field}`), {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.accessToken}`,
        project,
      },
    });

    const body = await response.json();

    if (!response.ok) {
      logger.error(
        { context: "fields.actions, deleteField", data: { status: response.status, body } },
        "Failed to delete field"
      );
      throw new Error("Failed to delete field");
    }

    logger.info({ context: "fields.actions, deleteField", data: { body } }, "Field deleted successfully");
    return { success: true };
  } catch (error) {
    logger.error({ context: "fields.actions, deleteField", error: getErrorData(error) }, "Error deleting field");
    return { success: false, errors: [{ field: "root", message: "An error has occured, please try again" }] };
  }
}
