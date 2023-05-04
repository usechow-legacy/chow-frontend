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

export type UploadFileInput = {
  apiKey: string;
  file: File;
  name: string;
  description: string;
};
export type UploadFile = ({
  apiKey,
  file,
  name,
  description,
}: UploadFileInput) => Promise<MediaType>;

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

export const uploadFile: UploadFile = async ({
  apiKey,
  file,
  name,
  description,
}) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("name", name);
  formData.append("description", description);

  const response = await fetch(buildApiLink("/media"), {
    method: "POST",
    body: formData,
    headers: {
      "x-api-key": apiKey,
    },
  });

  if (response.status !== 201) {
    throw new GenericError({
      name: Errors.SERVER_ERROR,
    });
  }

  const data = await response.json();
  return data;
};
