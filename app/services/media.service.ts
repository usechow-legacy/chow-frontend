import { buildApiLink } from "~/constants";
import Errors from "~/constants/errors.constants";
import GenericError from "~/errors";
import type { ServiceResponse } from "~/interfaces/core.type";
import type { MediaType } from "~/interfaces/media.type";
import { executeValidation, validateFile, validateString } from "~/validations/core.validation";

export type GetAllMediaInput = {
  token: string;
  apiKey: string;
};
export type GetAllMedia = ({ token, apiKey }: GetAllMediaInput) => Promise<Array<MediaType>>;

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

export const uploadFile: UploadFileType = async ({ apiKey, file, name, description }) => {
  try {
    const fieldErrors = {
      file: validateFile(file || undefined, {
        required: {
          value: true,
          message: "Carica un file.",
        },
      }),
    };
    executeValidation(fieldErrors);

    const response = await fetch(buildApiLink("/media/internal"), {
      method: "POST",
      body: JSON.stringify({
        name: name!,
        description: description!,
        filename: file?.name,
        size: file?.size,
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
        data: {
          generic: "Errore durante l'upload del file, riprova più tardi.",
        },
      });
    }

    return { success: true, data };
  } catch (error) {
    if (error instanceof GenericError) {
      return { success: false, error: error.name, data: error.data };
    }

    console.log({ message: `addMedia: ${apiKey}`, error });
    return {
      success: false,
      error: Errors.SERVER_ERROR,
      data: { generic: "Errore durante l'upload del file, riproa più tardi." },
    };
  }
};

type UpdateMediaInputType = {
  apiKey: string;
  id: string;
  body: FormData;
};

type UpdateMediaType = ({ apiKey, id, body }: UpdateMediaInputType) => Promise<ServiceResponse<unknown>>;

export const updateMedia: UpdateMediaType = async ({ apiKey, id, body }) => {
  try {
    const name = body.get("name") as string;
    const description = body.get("description") as string;

    const fieldErrors = {
      name: validateString(name, {
        required: {
          value: true,
          message: "Inserisci un nome.",
        },
        minLength: {
          value: 3,
          message: "Il nome deve essere di almeno 3 caratteri.",
        },
        maxLength: {
          value: 50,
          message: "Il nome deve essere di massimo 50 caratteri.",
        },
      }),
      description: validateString(description, {
        required: {
          value: true,
          message: "Inserisci una descrizione.",
        },
      }),
    };

    executeValidation(fieldErrors);

    const response = await fetch(buildApiLink(`/media/${id}`), {
      method: "PATCH",
      headers: {
        "x-api-key": apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        description,
      }),
    });

    if (response.status === 200) {
      return { success: true, data: undefined };
    }

    console.log({
      message: "Error updating file",
      response,
      data: await response.json(),
    });
    throw new Error("Error updating file");
  } catch (error) {
    if (error instanceof GenericError) {
      return { success: false, error: error.name, data: error.data };
    }

    return {
      success: false,
      error: Errors.SERVER_ERROR,
      data: { generic: "Errore durante l'aggiornamento del file." },
    };
  }
};

type DeleteMediaInputType = {
  apiKey: string;
  id: string;
};

export type DeleteMedia = ({ apiKey, id }: DeleteMediaInputType) => Promise<ServiceResponse<unknown>>;

export const deleteMedia: DeleteMedia = async ({ apiKey, id }) => {
  try {
    const response = await fetch(buildApiLink(`/media/${id}`), {
      method: "DELETE",
      headers: {
        "x-api-key": apiKey,
      },
    });

    if (response.status === 204) {
      return { success: true, data: undefined };
    }

    console.log({
      message: "Error deleting file",
      response,
      data: await response.json(),
    });
    throw new Error("Error deleting file");
  } catch (error) {
    if (error instanceof GenericError) {
      return { success: false, error: error.name, data: error.data };
    }

    return {
      success: false,
      error: Errors.SERVER_ERROR,
      data: { generic: "Errore durante l'eliminazione del file." },
    };
  }
};
