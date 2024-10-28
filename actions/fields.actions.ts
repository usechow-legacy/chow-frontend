"use server";

import { ActionError, authActionClient } from "@/lib/safe-action";
import { getApiUrl } from "@/lib/utils";
import { createFieldSchema, deleteFieldSchema, updateFieldSchema } from "@/schemas/field.schemas";
import { returnValidationErrors } from "next-safe-action";
import { revalidateTag } from "next/cache";
import * as v from "valibot";
import { createField } from "@/lib/services/fields.service";

export const createFieldAction = authActionClient
  .metadata({ actionName: "createField", message: "Create new field" })
  .schema(createFieldSchema)
  .bindArgsSchemas<
    [
      project: v.StringSchema<string>,
      entityType: v.StringSchema<string>,
      entity: v.StringSchema<string>,
      fieldType: v.NumberSchema<string>,
    ]
  >([
    v.string("Must provide a project physical name."),
    v.string("Must provide a valid entity type."),
    v.string("Must provide a entity physical name."),
    v.number("Must provide a field type id."),
  ])
  .action(async ({ parsedInput, bindArgsParsedInputs: [project, entityType, entity, fieldType], ctx }) => {
    const field = await createField({
      token: ctx.token,
      project,
      entityType,
      entity,
      fieldType,
      field: parsedInput,
    });
    revalidateTag("entities");
    console.log(field);

    return field;

    const response = await fetch(getApiUrl(`/${project}/models/fields`), {
      method: "POST",
      headers: {
        Authorization: `Bearer ${ctx.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        type: fieldType,
        logical_name: parsedInput.logicalName,
        physical_name: parsedInput.physicalName,
        description: parsedInput.description,
        required: true,
        placeholder: parsedInput.placeholder,
        multiple_values: parsedInput.multipleValues,
        source_field: parsedInput.sourceField,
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

    revalidateTag("entities");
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
  .action(async ({ parsedInput, bindArgsParsedInputs: [project, model, field], ctx }) => {
    const response = await fetch(getApiUrl(`/${project}/models/${model}/fields/${field}`), {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${ctx.token}`,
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

export const deleteField = authActionClient
  .metadata({ actionName: "deleteField", message: "Delete field" })
  .schema(deleteFieldSchema)
  .bindArgsSchemas<[project: v.StringSchema<string>, model: v.StringSchema<string>]>([
    v.string("Must provide a project physical name."),
    v.string("Must provide a model physical name."),
  ])
  .action(async ({ parsedInput, bindArgsParsedInputs: [project, model], ctx }) => {
    const response = await fetch(getApiUrl(`/${project}/models/${model}/fields/${parsedInput.field}`), {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${ctx.token}`,
        project,
      },
    });

    if (!response.ok) {
      const body = await response.json();
      throw new ActionError("Error while deleting field", {
        success: false,
        request: { body: parsedInput },
        response: { status: response.status, body },
      });
    }

    revalidateTag("models");
    return { success: true, response: { status: response.status } };
  });
