import { isEqual } from "lodash";
import { buildApiLink } from "~/constants";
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

type AddFieldToPageInput = {
  token: string;
  project: string;
  logicalName: string;
  physicalName: string;
  description: string;
  typeId: string;
  multipleValues?: boolean;
  required?: boolean;
  pageId: number;
};

type AddFieldToPage = (input: AddFieldToPageInput) => Promise<Page>;

export const addFieldToPage: AddFieldToPage = async ({
  token,
  project,
  logicalName,
  physicalName,
  description,
  typeId,
  multipleValues,
  required,
  pageId,
}) => {
  console.log({
    token,
    project,
    logicalName,
    physicalName,
    description,
    typeId,
    multipleValues,
    required,
    pageId,
  });
  return Promise.resolve({} as any);
};
