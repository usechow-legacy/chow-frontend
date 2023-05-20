import { buildApiLink } from "~/constants";
import Errors from "~/constants/errors.constants";
import GenericError from "~/errors";
import type { ServiceResponse } from "~/interfaces/core.type";
import type { FieldType } from "~/interfaces/models/field.type";

export type GetRelationDataInput = {
  apiKey: string;
  field: FieldType;
};
export type GetRelationData = (input: GetRelationDataInput) => Promise<
  ServiceResponse<{
    [key: string]: unknown;
  }>
>;

export const getRelationData: GetRelationData = async ({ apiKey, field }) => {
  try {
    const response = await fetch(
      buildApiLink(`/content/relation/${field.id}`),
      {
        method: "GET",
        headers: {
          "x-api-key": apiKey,
        },
      }
    );

    if (response.status !== 200) {
      throw new Error("SERVER_ERROR");
    }

    const data = await response.json();
    return { success: true, data };
  } catch (error) {
    if (error instanceof GenericError) {
      return { success: false, error: error.name, data: error.data };
    }

    console.log({ message: `getRelationData: ${apiKey}`, error });
    return { success: false, error: Errors.SERVER_ERROR, data: error };
  }
};
