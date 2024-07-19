import { buildApiLink } from "~/constants";
import Errors from "~/constants/errors.constants";
import GenericError from "~/errors";
import type { ServiceResponse } from "~/interfaces/core.type";
import { type ModelType } from "~/interfaces/models/model.type";
import { validateContentData } from "~/utils";
import logger from "~/utils/logger";

export type GetRelationDataInput = {
  apiKey: string;
  fieldPhysicalName: string;
};
export type GetRelationData = (input: GetRelationDataInput) => Promise<
  ServiceResponse<{
    [key: string]: unknown;
  }>
>;

export const getRelationData: GetRelationData = async ({ apiKey, fieldPhysicalName }) => {
  try {
    const response = await fetch(buildApiLink(`/content/relation/${fieldPhysicalName}`), {
      method: "GET",
      headers: {
        "x-api-key": apiKey,
      },
    });
    const data = await response.json();

    if (response.status === 200) {
      return { success: true, data };
    }

    logger.error({ status: response.status, error: data });
    throw new Error("SERVER_ERROR");
  } catch (error) {
    if (error instanceof GenericError) {
      return { success: false, error: error.name, data: error.data };
    }

    logger.error({ message: `getRelationData: ${apiKey}`, error });
    return { success: false, error: Errors.SERVER_ERROR, data: error };
  }
};

export type AddContentInput = {
  apiKey: string;
  model: ModelType;
  body: FormData;
};
export type AddContent = (input: AddContentInput) => Promise<ServiceResponse<{ [key: string]: unknown } | undefined>>;

export const addContent: AddContent = async ({ apiKey, model, body }) => {
  try {
    const fields = model.fields?.map((field) => field) || [];
    const data = validateContentData({ data: body, fields });

    const response = await fetch(buildApiLink("/content"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        model: model.id.toString(),
      },
      body: JSON.stringify(data),
    });

    if (response.status === 201) {
      return { success: true, data: undefined };
    }

    logger.error({ status: response.status, error: await response.json() });
    throw new Error(Errors.SERVER_ERROR);
  } catch (error) {
    if (error instanceof GenericError) {
      return { success: false, error: error.name, data: error.data };
    }

    console.log({ message: `addContent: ${apiKey}`, error });
    return {
      success: false,
      error: Errors.SERVER_ERROR,
      data: { root: "Unexpected error, please try again." },
    };
  }
};

export type UpdateContentInput = {
  apiKey: string;
  model: ModelType;
  id: number;
  body: FormData;
};
export type UpdateContent = (input: UpdateContentInput) => Promise<ServiceResponse<{ [key: string]: unknown }>>;

export const updateContent: UpdateContent = async ({ apiKey, model, id, body }) => {
  try {
    const fields = model.fields?.map((field) => field) || [];
    const data = validateContentData({ data: body, fields });

    const response = await fetch(buildApiLink(`/content/${id}`), {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        model: model.id.toString(),
      },
      body: JSON.stringify(data),
    });

    if (response.status === 200) {
      return { success: true, data: {} };
    }

    console.log({ status: response.status, error: await response.json() });
    throw new Error(Errors.SERVER_ERROR);
  } catch (error) {
    logger.error({
      message: `updateContent: ${apiKey}`,
      error: error,
    });
    if (error instanceof GenericError) {
      return { success: false, error: error.name, data: error.data };
    }

    return {
      success: false,
      error: Errors.SERVER_ERROR,
      data: { root: "Unexpected error, please try again." },
    };
  }
};

export type DeleteContentInput = {
  apiKey: string;
  model: number;
  id: number;
};
export type DeleteContent = (input: DeleteContentInput) => Promise<ServiceResponse<undefined>>;

export const deleteContent: DeleteContent = async ({ apiKey, model, id }) => {
  try {
    const response = await fetch(buildApiLink(`/content/${id}`), {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        model: model.toString(),
      },
    });

    if (response.status !== 200) {
      console.log({ status: response.status, error: await response.json() });
      throw new Error("SERVER_ERROR");
    }

    return { success: true, data: undefined };
  } catch (error) {
    if (error instanceof GenericError) {
      return { success: false, error: error.name, data: error.data };
    }

    console.log({ message: `deleteContent: ${apiKey}`, error });
    return { success: false, error: Errors.SERVER_ERROR, data: error };
  }
};
