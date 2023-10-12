import { isEqual } from "lodash";
import { buildApiLink } from "~/constants";
import Errors from "~/constants/errors.constants";
import GenericError from "~/errors";
import { ServiceResponse } from "~/interfaces/core.type";
import type { Page } from "~/interfaces/pages";

type AddPageInput = {
  token: string;
  project: string;
  body: FormData;
};

type AddPage = (input: AddPageInput) => Promise<Page>;

export const addPage: AddPage = async ({ token, project, body }) => {
  const logicalName = body.get("logical_name") as string;
  const physicalName = body.get("physical_name") as string;
  const description = body.get("description") as string;
  const sectionId = Number.parseInt(body.get("section") as string);

  try {
    const response = await fetch(buildApiLink("/pages"), {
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
        section_id: sectionId,
      }),
    });

    if (!isEqual(response.status, 201)) {
      console.log({ status: response.status, body: await response.json() });
      throw new Error("Error while creating page");
    }

    return response.json();
  } catch (error) {
    console.log({ message: `addPage: ${token}`, error });
    throw error;
  }
};

type GetPageByPhysicalNameInput = {
  token: string;
  project: string;
  pagePhysicalName: string;
};

type GetPageByPhysicalName = (
  input: GetPageByPhysicalNameInput
) => Promise<Page>;

export const getPageByPhysicalName: GetPageByPhysicalName = async ({
  token,
  project,
  pagePhysicalName,
}) => {
  try {
    const response = await fetch(buildApiLink(`/pages/${pagePhysicalName}`), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        project,
      },
    });

    if (!isEqual(response.status, 200)) {
      console.log({ status: response.status, body: await response.json() });
      throw new Error("Error while fetching page");
    }

    return response.json();
  } catch (error) {
    console.log({ message: `getPageByPhysicalName: ${token}`, error });
    throw error;
  }
};

export type AddFieldToPageInput = {
  token: string;
  pageId: number;
  fieldType: number;
  logicalName: string;
  physicalName: string;
  description: string;
  required: boolean;
  multipleValues: boolean;
  project: string;
  relationModelId: number;
  relationType: string;
  relationLabelFieldId: number;
  placeholder?: string;
};

type AddFieldToPage = (
  input: AddFieldToPageInput
) => Promise<ServiceResponse<unknown>>;

export const addFieldToPage: AddFieldToPage = async ({
  token,
  pageId,
  fieldType,
  logicalName,
  physicalName,
  description,
  required,
  multipleValues,
  project,
  relationModelId,
  relationType,
  relationLabelFieldId,
  placeholder,
}) => {
  try {
    const response = await fetch(buildApiLink("/pages/fields"), {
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
        page_id: pageId,
        multiple_values: multipleValues,
        relation_model_id: relationModelId,
        relation_type: relationType,
        relation_label_field_id: relationLabelFieldId,
        placeholder,
      }),
    });

    if (!isEqual(response.status, 201)) {
      throw new GenericError({
        name: Errors.SERVER_ERROR,
        data: await response.json(),
      });
    }

    return { success: true, data: await response.json() };
  } catch (error) {
    if (error instanceof GenericError) {
      return { success: false, error: error.name, data: error.data };
    }

    console.log({ message: `addField: ${token}`, error });
    return { success: false, error: Errors.SERVER_ERROR, data: error };
  }
};
