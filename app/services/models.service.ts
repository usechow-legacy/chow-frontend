import { isEqual } from "lodash";
import { buildApiLink } from "~/constants";
import type { FieldType } from "~/interfaces/models/field.type";

export type AddSectionType = ({
  token,
  project,
  logicalName,
  physicalName,
}: {
  token: string;
  project: string;
  logicalName: string;
  physicalName: string;
}) => Promise<{}>;

export type getModelsType = (token: string) => Promise<Array<{}>>;

export type addFieldType = (
  token: string,
  modelId: number,
  fieldType: number,
  logicalName: string,
  physicalName: string,
  description: string,
  required: boolean,
  project: string
) => Promise<FieldType>;

export type UpdateFieldType = ({
  token,
  project,
  model,
  field,
  data,
}: {
  token: string;
  project: string;
  model: string;
  field: string;
  data: { logical_name?: string; description?: string };
}) => Promise<{}>;

export type DeleteFieldType = ({
  token,
  project,
  model,
  field,
}: {
  token: string;
  project: string;
  model: string;
  field: string;
}) => Promise<{}>;

export const addSection: AddSectionType = async ({
  token,
  project,
  logicalName,
  physicalName,
}) => {
  try {
    const response = await fetch(buildApiLink("/sections"), {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        project,
      },
      body: JSON.stringify({
        logical_name: logicalName,
        physical_name: physicalName,
      }),
    });

    return response.json();
  } catch (error) {
    console.log({ message: `addSection: ${token}`, error });
    throw error;
  }
};

export const addField: addFieldType = async (
  token,
  modelId,
  fieldType,
  logicalName,
  physicalName,
  description,
  required,
  project
) => {
  try {
    const response = await fetch(buildApiLink("/models/fields"), {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        project,
      },
      body: JSON.stringify({
        logical_name: logicalName,
        physical_name: physicalName,
        description,
        type_id: fieldType,
        required,
        model_id: modelId,
      }),
    });

    if (!isEqual(response.status, 201)) {
      console.log({ status: response.status, body: await response.json() });
      throw new Error("Error while adding field");
    }

    return response.json();
  } catch (error) {
    console.log({ message: `addField: ${token}`, error });
    throw error;
  }
};

export const updateField: UpdateFieldType = async ({
  token,
  project,
  model,
  field,
  data,
}) => {
  try {
    const response = await fetch(
      buildApiLink(`/models/${model}/fields/${field}`),
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          project,
        },
        body: JSON.stringify({
          logical_name: data.logical_name,
          description: data.description,
        }),
      }
    );

    return response.json();
  } catch (error) {
    console.log({ message: `updateField: ${token}`, error });
    throw error;
  }
};

export const deleteField: DeleteFieldType = async ({
  token,
  project,
  model,
  field,
}) => {
  try {
    const response = await fetch(
      buildApiLink(`/models/${model}/fields/${field}`),
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          project,
        },
      }
    );

    return response.json();
  } catch (error) {
    console.log({ message: `removeField: ${token}`, error });
    throw error;
  }
};
