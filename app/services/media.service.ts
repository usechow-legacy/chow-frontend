import { buildApiLink } from "~/constants";
import Errors from "~/constants/errors.constants";
import GenericError from "~/errors";
import type { ServiceResponse } from "~/interfaces/core.type";
import type { MediaType } from "~/interfaces/media.type";
import {
  executeValidation,
  validateFile,
  validateString,
} from "~/validations/core.validation";

export type GetAllMediaInput = {
  token: string;
  apiKey: string;
};
export type GetAllMedia = ({
  token,
  apiKey,
}: GetAllMediaInput) => Promise<Array<MediaType>>;

export type UploadFileInputType = {
  apiKey: string;
  file?: File;
  name?: string;
  description?: string;
};
export type UploadFileType = ({
  apiKey,
  file,
  name,
  description,
}: UploadFileInputType) => Promise<ServiceResponse<unknown>>;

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
    console.log(await response.json());
    throw new GenericError({
      name: Errors.SERVER_ERROR,
    });
  }

  const data = await response.json();
  return data;
};

export const uploadFile: UploadFileType = async ({
  apiKey,
  file,
  name,
  description,
}) => {
  try {
    const fieldErrors = {
      file: validateFile(file || undefined, {
        required: {
          value: true,
          message: "Carica un file.",
        },
      }),
      name: validateString(name || "", {
        required: {
          value: true,
          message: "Inserisci il nome del file.",
        },
        minLength: {
          value: 3,
        },
        maxLength: {
          value: 255,
        },
      }),
      description: validateString(description || "", {
        required: {
          value: true,
          message: "Inserisci una descrizione valida per questo campo.",
        },
      }),
    };
    executeValidation(fieldErrors);

    const response = await fetch(buildApiLink("/media"), {
      method: "POST",
      body: JSON.stringify({
        name: name!,
        description: description!,
        filename: file?.name,
      }),
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
      },
    });

    if (response.status !== 201) {
      throw new GenericError({
        name: Errors.SERVER_ERROR,
      });
    }

    const data = await response.json();
    console.log({ data });

    // put object to s3 with presigned url
    const fileResponse = await fetch(data.url, {
      method: "PUT",
      body: file,
    });

    if (fileResponse.status !== 200) {
      console.error({ message: "Error uploading file to S3", fileResponse });
      await fetch(buildApiLink(`/media/${data.id}`), {
        method: "DELETE",
        headers: {
          "x-api-key": apiKey,
        },
      });

      throw new GenericError({
        name: Errors.SERVER_ERROR,
        message: "Error uploading file to S3",
      });
    }

    return { success: true, data };
  } catch (error) {
    if (error instanceof GenericError) {
      return { success: false, error: error.name, data: error.data };
    }

    console.log({ message: `addMedia: ${apiKey}`, error });
    return { success: false, error: Errors.SERVER_ERROR, data: error };
  }
};
