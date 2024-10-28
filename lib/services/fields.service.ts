import { CreateFieldInput } from "@/schemas/field.schemas";
import { FieldType } from "../enums/field-type.enum";
import { getApiUrl } from "../utils";
import { ActionError, HttpError } from "../safe-action";
import { Field, FieldEntity } from "../entities/field.entity";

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
      input: { project, entityType, entity, fieldType, field },
      output: body,
    });
  }

  return FieldEntity.fromRaw(body);
};

export const deleteField = async ({
  token,
  project,
  entityType,
  entity,
  field,
}: {
  token: string;
  project: string;
  entityType: string;
  entity: string;
  field: string;
}): Promise<Field> => {
  const response = await fetch(getApiUrl(`/${project}/entities/${entityType}/${entity}/fields/${field}`), {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const body = await response.json();

  if (!response.ok) {
    throw new ActionError("An error occured while deleting field, please try again later.", {
      input: { project, entityType, entity, field },
      output: body,
    });
  }

  return FieldEntity.fromRaw(body);
};
