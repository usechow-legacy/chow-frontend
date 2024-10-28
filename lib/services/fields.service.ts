import { CreateFieldInput } from "@/schemas/field.schemas";
import { FieldType } from "../enums/field-type.enum";
import { getApiUrl } from "../utils";
import { ActionError, HttpError } from "../safe-action";
import { FieldEntity } from "../entities/field.entity";

export const createField = async ({
  token,
  project,
  entityType,
  entity,
  fieldType,
  field,
}: {
  token: string;
  project: string;
  entityType: string;
  entity: string;
  fieldType: FieldType;
  field: CreateFieldInput;
}) => {
  const response = await fetch(getApiUrl(`/${project}/entities/${entityType}/${entity}/fields`), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      type: fieldType,
      logical_name: field.logicalName,
      physical_name: field.physicalName,
      description: field.description,
      placeholder: field.placeholder,
      required: field.required,
      multiple_values: field.multipleValues,
      source_field: field.sourceField,
    }),
  });
  const body = await response.json();

  if (response.status === 409) {
    throw new ActionError("A field with this identifier already exists.");
  }

  if (!response.ok) {
    throw new ActionError("An error occured while creating field, please try again later.", {
      project,
      entityType,
      entity,
      fieldType,
      field,
      response: body,
    });
  }

  return FieldEntity.fromRaw(body);
};
