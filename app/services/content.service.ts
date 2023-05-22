import { buildApiLink } from "~/constants";
import Errors from "~/constants/errors.constants";
import GenericError from "~/errors";
import type { ServiceResponse } from "~/interfaces/core.type";

export type GetRelationDataInput = {
  apiKey: string;
  id: string;
};
export type GetRelationData = (input: GetRelationDataInput) => Promise<
  ServiceResponse<{
    [key: string]: unknown;
  }>
>;

export const getRelationData: GetRelationData = async ({ apiKey, id }) => {
  try {
    const response = await fetch(buildApiLink(`/content/relation/${id}`), {
      method: "GET",
      headers: {
        "x-api-key": apiKey,
      },
    });

    if (response.status !== 200) {
      console.log(response.status);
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
