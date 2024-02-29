import { buildApiLink } from "~/constants";
import Errors from "~/constants/errors.constants";
import GenericError from "~/errors";
import type { ServiceResponse } from "~/interfaces/core.type";
import type { ProjectRawType, ProjectType } from "~/interfaces/projects.type";
import logger from "~/utils/logger";
import { executeValidation, validateFile, validateString } from "~/validations/core.validation";

export type GetProjectsType = (token: string) => Promise<Array<ProjectType>>;

/**
 * Fetches all projects from the API for the logged user.
 *
 * @param token Access token
 * @returns Array of projects
 * @author Mandeep Singh <sonomandeep@gmail.com>
 */
export const getProjects: GetProjectsType = async (token) => {
  try {
    const response = await fetch(buildApiLink("/projects"), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const projects: ProjectRawType[] = await response.json();

    return projects.map((project: ProjectRawType) => ({
      id: project.id,
      physicalName: project.physical_name,
      logicalName: project.logical_name,
      logo: project.logo,
      admins: project.admins,
    }));
  } catch (error) {
    console.log({ message: `getProjects: ${token}`, error });
    throw error;
  }
};

export type GetProjectType = (token: string, physicalName: string) => Promise<ProjectType>;

export const getProjectByPhysicalName: GetProjectType = async (token, physicalName) => {
  try {
    const response = await fetch(buildApiLink(`/projects/${physicalName}`), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const project: ProjectRawType = await response.json();

    return {
      id: project.id,
      physicalName: project.physical_name,
      logicalName: project.logical_name,
      apiKey: project.api_key,
      logo: project.logo,
      admins: project.admins,
    };
  } catch (error) {
    console.log({ message: `getProject: ${token}`, error });
    throw error;
  }
};

export type AddProjectType = (
  token: string,
  body: FormData,
) => Promise<
  ServiceResponse<{
    logicalName: string;
    physicalName: string;
    logo: File;
    errors?: { [key: string]: string };
  }>
>;

export const addProject: AddProjectType = async (token, body) => {
  const logical_name = body.get("logical_name") as string;
  const physical_name = body.get("physical_name") as string;
  const logo = body.get("file") as File;

  try {
    const fieldErrors = {
      name: validateString(logical_name, {
        required: { value: true, message: "Inserisci il nome del progetto." },
        minLength: {
          value: 3,
          message: "Il nome del progetto deve contenere almeno 3 caratteri.",
        },
        maxLength: {
          value: 50,
          message: "Il nome del progetto può contenere al massimo 50 caratteri.",
        },
      }),
      physicalName: validateString(physical_name, {
        required: { value: true, message: "Inserisci il nome del progetto." },
        minLength: {
          value: 3,
          message: "Il nome del progetto deve contenere almeno 3 caratteri.",
        },
        maxLength: {
          value: 50,
          message: "Il nome del progetto può contenere al massimo 50 caratteri.",
        },
        isSlug: {
          value: true,
          message: "Il nome del progetto può contenere solo caratteri alfanumerici.",
        },
      }),
      logo: validateFile(logo, {
        required: { value: true, message: "Carica un logo." },
      }),
    };

    executeValidation(fieldErrors);

    const response = await fetch(buildApiLink("/projects"), {
      method: "POST",
      body: JSON.stringify({
        logical_name,
        physical_name,
        file_name: logo.name,
      }),
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
    const responseData = await response.json();

    if (response.status === 409) {
      return {
        success: false,
        error: Errors.CONFLICT,
        data: {
          name: "Un progetto con questo identificatore esiste già, prova a generarne un altro.",
        },
      };
    }

    if (response.status !== 201) {
      logger.error({ message: `addProject: ${token}`, response, data: responseData });
      throw new Error("Si è verificato un errore, riprova più tardi.");
    }

    // put object to s3 with presigned url
    const fileResponse = await fetch(responseData.url, {
      method: "PUT",
      body: logo,
    });

    if (fileResponse.status !== 200) {
      console.error({ message: "Error uploading file to S3", fileResponse });
      await fetch(buildApiLink(`/projects/${responseData.id}`), {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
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

    return {
      success: true,
      data: { logicalName: logical_name, physicalName: physical_name, logo },
    };
  } catch (error) {
    if (error instanceof GenericError) {
      return {
        success: false,
        error: error.name,
        data: error.data,
      };
    }

    console.log({ message: `addProject: ${token}`, error });
    return {
      success: false,
      error: Errors.SERVER_ERROR,
      data: {
        generic: "Si è verificato un errore, riprova più tardi.",
      },
    };
  }
};

export type SendInviteInput = { token: string; project: string; email: string };
export type SendInvite = ({ token, project, email }: SendInviteInput) => Promise<ServiceResponse<{ email: string }>>;

export const sendInvite: SendInvite = async ({ token, project, email }) => {
  try {
    const response = await fetch(buildApiLink(`/projects/${project}/invite`), {
      method: "POST",
      body: JSON.stringify({ receiver_email: email }),
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    if (response.status === 204) {
      return { success: true, data: { email } };
    }

    if (response.status === 409) {
      return {
        success: false,
        error: "L'utente è già stato invitato, aspetta che accetti l'invito.",
        data: { email },
      };
    }

    return {
      success: false,
      data: { email },
      error: "Si è verificato un errore, riprova più tardi.",
    };
  } catch (error) {
    console.log({ message: `sendInvite: ${token}`, error });
    return {
      success: false,
      error: error,
      data: error,
    };
  }
};

export type AcceptInviteInput = {
  token: string;
  code: string;
};
export type AcceptInvite = ({ token, code }: AcceptInviteInput) => Promise<ServiceResponse<null>>;

export const acceptInvite: AcceptInvite = async ({ token, code }) => {
  try {
    await fetch(buildApiLink("/projects/accept-invite"), {
      method: "POST",
      body: JSON.stringify({ token: code }),
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    return { success: true, data: null };
  } catch (error) {
    console.log({ message: `acceptInvite: ${token}`, error });
    throw error;
  }
};
