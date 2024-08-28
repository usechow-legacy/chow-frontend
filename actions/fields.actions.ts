"use server";

import { FieldType } from "@/lib/enums/field-type.enum";
import { logger } from "@/lib/logger";
import { ActionError, authActionClient } from "@/lib/safe-action";
import { getSession } from "@/lib/session";
import { MutationResponse } from "@/lib/types/mutation-response.type";
import { getApiUrl, getErrorData } from "@/lib/utils";
import { createFieldSchema, updateFieldSchema } from "@/schemas/field.schemas";
import { returnValidationErrors } from "next-safe-action";
import { revalidateTag } from "next/cache";
import * as v from "valibot";
import { getModelByPhysicalName } from "./models.actions";

export const createField = authActionClient
  .metadata({ actionName: "createField", message: "Create new field" })
  .schema(createFieldSchema)
  .bindArgsSchemas<[project: v.StringSchema<string>, model: v.StringSchema<string>, type: v.NumberSchema<string>]>([
    v.string("Must provide a project physical name."),
    v.string("Must provide a model physical name."),
    v.number("Must provide a field type id."),
  ])
  .action(async ({ parsedInput, bindArgsParsedInputs: [project, model, fieldType] }) => {
    const session = await getSession();

    const currentModel = await getModelByPhysicalName(project, model);
    if (!currentModel.success || !currentModel.data) {
      throw new ActionError("Error while getting model by physical name", { project, model });
    }

    const response = await fetch(getApiUrl("/models/fields"), {
      method: "POST",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        "Content-Type": "application/json",
        project,
      },
      body: JSON.stringify({
        model_id: currentModel.data.id,
        type_id: parsedInput.isDecimal ? FieldType.DECIMAL_NUMBER : fieldType,
        logical_name: parsedInput.logicalName,
        physical_name: parsedInput.physicalName,
        description: parsedInput.description,
        placeholder: parsedInput.placeholder,
        required: true,
        multiple_values: parsedInput.isMultiple,
        destination_model: parsedInput.destinationModel,
        display_field: parsedInput.displayField,
        relation_type: parsedInput.relationType,
      }),
    });

    const body = await response.json();

    if (response.status === 409) {
      returnValidationErrors(createFieldSchema, {
        physicalName: {
          _errors: ["Field with this physical name already exists."],
        },
      });
    }

    if (!response.ok) {
      throw new ActionError("Error while creating field", {
        input: parsedInput,
        response: { status: response.status, body },
      });
    }

    revalidateTag("models");
    return { success: true };
  });

export const updateField = authActionClient
  .metadata({ actionName: "updateField", message: "Update field" })
  .schema(updateFieldSchema)
  .bindArgsSchemas<[project: v.StringSchema<string>, model: v.StringSchema<string>, field: v.StringSchema<string>]>([
    v.string("Must provide a project physical name."),
    v.string("Must provide a model physical name."),
    v.string("Must provide a field physical name."),
  ])
  .action(async ({ parsedInput, bindArgsParsedInputs: [project, model, field] }) => {
    const session = await getSession();

    const response = await fetch(getApiUrl(`/models/${model}/fields/${field}`), {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.accessToken}`,
        project,
      },
      body: JSON.stringify({
        logical_name: parsedInput.logicalName,
        description: parsedInput.description,
        placeholder: parsedInput.placeholder,
      }),
    });

    const body = await response.json();

    if (!response.ok) {
      throw new ActionError("Error while updating field", {
        input: parsedInput,
        response: { status: response.status, body },
      });
    }

    revalidateTag("models");
  });

export async function deleteField(project: string, model: string, field: string): Promise<MutationResponse<"root">> {
  try {
    const session = await getSession();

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

    return { success: true };
  } catch (error) {
    logger.error({ context: "fields.actions, deleteField", error: getErrorData(error) }, "Error deleting field");
    return { success: false, errors: [{ field: "root", message: "An error has occured, please try again" }] };
  }
}
