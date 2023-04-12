import { buildApiLink } from "~/constants";
import Errors from "~/constants/errors.constants";
import GenericError from "~/errors";
import type { MediaType } from "~/interfaces/media.type";

export type GetAllMediaInput = {
  token: string;
  apiKey: string;
};
export type GetAllMedia = ({
  token,
  apiKey,
}: GetAllMediaInput) => Promise<Array<MediaType>>;

export const getAllMedia: GetAllMedia = async ({ token, apiKey }) => {
  const response = await fetch(buildApiLink("/media"), {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      "x-api-key": apiKey,
    },
  });

  if (response.status !== 200) {
    throw new GenericError({
      name: Errors.SERVER_ERROR,
    });
  }

  const data = await response.json();
  return data;
};
