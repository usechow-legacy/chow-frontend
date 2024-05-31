import { buildApiLink } from "~/constants";
import Errors from "~/constants/errors.constants";
import GenericError from "~/errors";
import { Admin, AdminEntity, AdminRaw } from "~/interfaces/common/admin";
import type { ServiceResponse } from "~/interfaces/core.type";
import type { ProjectRawType, ProjectType } from "~/interfaces/projects.type";
import { Plan, PlanEntity, PlanRaw } from "~/lib/entities/plan.entity";
import logger from "~/utils/logger";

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
    logger.info({
      message: "projects.service, getProjects",
      data: {
        token,
      },
    });

    const response = await fetch(buildApiLink("/projects"), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const projects: ProjectRawType[] = await response.json();

    logger.error({
      message: "projects.service, getProjects",
      data: {
        token,
        projects,
      },
    });

    if (!projects) {
      logger.warn({
        context: "projects.service, getProjects",
        message: "No projects found",
        data: {
          token,
          projects,
        },
      });

      return [];
    }

    return projects.map((project: ProjectRawType) => ({
      id: project.id,
      physicalName: project.physical_name,
      logicalName: project.logical_name,
      logo: project.logo,
      admins: project.admins,
      active: project.active,
    }));
  } catch (error) {
    logger.error({
      message: "projects.service, getProjects",
      error: "Error during get projects",
      data: {
        token,
      },
    });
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
      active: project.active,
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
    stripe_url: string;
  }>
>;
export const addProject: AddProjectType = async (token, body) => {
  const logical_name = body.get("logical_name") as string;
  const physical_name = body.get("physical_name") as string;
  const product = body.get("product") as string;
  const logo = body.get("logo") as File;

  try {
    const response = await fetch(buildApiLink("/projects"), {
      method: "POST",
      body: JSON.stringify({
        logical_name,
        physical_name,
        product,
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
          physicalName: "Un progetto con questo identificatore esiste già, generane un altro.",
        },
      };
    }

    if (response.status !== 201) {
      logger.error({ message: `addProject: ${token}`, response, data: responseData });
      throw new Error("Si è verificato un errore, riprova più tardi.");
    }

    // put object to s3 with presigned url
    const fileResponse = await fetch(responseData.logo_url, {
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
          root: "Errore durante l'upload del file, riprova più tardi.",
        },
      });
    }

    return {
      success: true,
      data: { stripe_url: responseData.stripe_url },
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
        root: "Si è verificato un errore, riprova più tardi.",
      },
    };
  }
};

export type UpdateProjectInput = {
  token: string;
  project: string;
  logicalName: string;
};
export type UpdateProject = ({
  token,
  project,
  logicalName,
}: UpdateProjectInput) => Promise<ServiceResponse<ProjectType | undefined>>;
export const updateProject = async (token: string, project: string, logicalName: string) => {
  logger.info({ message: "projects.service, updateProject", data: { token, project, logicalName } });

  try {
    const response = await fetch(buildApiLink(`/projects/${project}`), {
      method: "PATCH",
      body: JSON.stringify({ logical_name: logicalName }),
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    const data = await response.json();
    logger.info({ message: "projects.service, updateProject", data });

    if (response.status === 200) {
      return { success: true, data };
    }

    if (response.status === 404) {
      return { success: false, error: Errors.NOT_FOUND, data: { root: "Project not found." } };
    }

    logger.error({
      message: "projects.service, updateProject",
      error: Errors.SERVER_ERROR,
      data: {
        root: "Unexpected error, retry later.",
      },
    });
    return { success: false, error: Errors.SERVER_ERROR, data: { token, project } };
  } catch (error) {
    logger.error({ message: "projects.service, updateProject", error, data: { token, project, logicalName } });
    return {
      success: false,
      error: Errors.SERVER_ERROR,
      data: {
        root: "Unexpected error, retry later.",
      },
    };
  }
};

export type SendInviteInput = { token: string; project: string; email: string };
export type SendInvite = ({
  token,
  project,
  email,
}: SendInviteInput) => Promise<ServiceResponse<{ email: string } | unknown>>;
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

export type DeleteProjectInput = { token: string; project: string };
export type DeleteProject = ({ token, project }: DeleteProjectInput) => Promise<ServiceResponse<null>>;
export const deleteProject: DeleteProject = async ({ token, project }) => {
  try {
    await fetch(buildApiLink(`/projects/${project}`), {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return { success: true, data: null };
  } catch (error) {
    logger.error({ message: `deleteProject: ${token}`, error });
    return {
      success: false,
      error: "Si è verificato un errore durante l'eliminazione del progetto",
      data: null,
    };
  }
};

export type GetAdminsInput = { token: string; project: string };
export type GetAdmins = ({ token, project }: GetAdminsInput) => Promise<ServiceResponse<Array<Admin>>>;
export const getAdmins: GetAdmins = async ({ token, project }) => {
  try {
    const response = await fetch(buildApiLink(`/projects/${project}/admins`), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();
    if (response.status === 200) {
      const admins = data.map((admin: AdminRaw) => AdminEntity.fromJson(admin));
      return { success: true, data: admins };
    }

    logger.error({ message: `getAdmins: ${token}`, response, data });
    throw new Error("Si è verificato un errore durante il recupero degli amministratori");
  } catch (error) {
    console.log({ message: `getAdmins: ${token}`, error });
    return {
      success: false,
      error: "Si è verificato un errore durante il recupero degli amministratori",
      data: [],
    };
  }
};

export type GetPlansInput = { token: string };
export type GetPlans = ({ token }: GetPlansInput) => Promise<ServiceResponse<Array<Plan>>>;
export const getPlans: GetPlans = async ({ token }) => {
  try {
    const response = await fetch(buildApiLink("/payments/plans"), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();
    if (response.status === 200) {
      const plans = data.map((plan: PlanRaw) => PlanEntity.fromJson(plan));
      return { success: true, data: plans };
    }

    logger.error({ message: `getPlans: ${token}`, response, data });
    throw new Error("Unexpected error during getPlans");
  } catch (error) {
    console.log({ message: `getPlans: ${token}`, error });
    return {
      success: false,
      error: "Unexpected error during getPlans",
      data: [],
    };
  }
};

export type UpdateLogoInput = {
  token: string;
  project: string;
  logo: File;
};
export type UpdateLogo = ({
  token,
  project,
  logo,
}: UpdateLogoInput) => Promise<ServiceResponse<undefined | Record<string, string>>>;
export const updateLogo: UpdateLogo = async ({ token, project, logo }) => {
  try {
    const formData = new FormData();
    formData.append("file", logo);

    const presignedUrlResponse = await fetch(buildApiLink(`/projects/${project}/logo`), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const { filename, url } = await presignedUrlResponse.json();

    if (!filename || !url) {
      logger.error({
        message: "projects.service, updateLogo",
        error: "Error during get presigned url",
        data: {
          filename,
          url,
        },
      });

      return { success: false, data: { logo: "An error occurred while updating project logo, please try again" } };
    }

    const fileResponse = await fetch(url, {
      method: "PUT",
      body: logo,
    });

    if (!fileResponse || fileResponse.status !== 200) {
      logger.error({
        message: "projects.service, updateLogo",
        error: "Error during file upload",
        data: {
          filename,
          url,
        },
      });

      return { success: false, data: { logo: "An error occurred while updating project logo, please try again" } };
    }

    const response = await fetch(buildApiLink(`/projects/${project}/logo`), {
      method: "PATCH",
      body: JSON.stringify({
        filename,
      }),
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    if (response.status === 204) {
      return { success: true, data: undefined };
    }

    logger.error({ message: `updateLogo: ${token}`, data: { status: response.status, body: await response.json() } });
    throw new Error("Unexpected error during updateLogo");
  } catch (error) {
    logger.error({
      message: "projects.service, updateLogo",
      error,
    });
    return {
      success: false,
      error: Errors.SERVER_ERROR,
      data: { logo: "An error occurred while updating project logo, please try again later." },
    };
  }
};
