"use server";

import PlanEntity, { Plan, PlanRaw } from "@/lib/entities/plan.entity";
import ProjectEntity, { Project, ProjectRaw } from "@/lib/entities/project.entity";
import { Errors } from "@/lib/enums/errors.enum";
import { logger } from "@/lib/logger";
import { getSession } from "@/lib/session";
import { MutationResponse } from "@/lib/types/mutation-response.type";
import { ServiceResponse } from "@/lib/types/service-response.type";
import { getApiUrl, getErrorData } from "@/lib/utils";
import { revalidateTag } from "next/cache";
import { redirect } from "next/navigation";

export const getProject: (project: string) => Promise<ServiceResponse<Project>> = async (project) => {
  try {
    const session = await getSession();

    logger.info(
      { context: "projects.actions, getProject", data: { user: session.user.id, project } },
      "Fetching project"
    );

    const response = await fetch(getApiUrl(`/projects/${project}`), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
      cache: "no-store",
      next: { tags: ["project"] },
    });

    const body = (await response.json()) as ProjectRaw;

    logger.info(
      { context: "projects.actions, getProject", data: { user: session.user.id, status: response.status, body } },
      "Fetched project response"
    );

    return {
      success: true,
      data: ProjectEntity.fromJson(body),
    };
  } catch (error) {
    logger.error(
      { context: "projects.actions, getProject", data: { project }, error: getErrorData(error) },
      "Failed to fetch project"
    );
    return { success: false, message: Errors.SERVER_ERROR };
  }
};

export const getProjects: () => Promise<ServiceResponse<Array<Project>>> = async () => {
  try {
    const session = await getSession();
    logger.info({ context: "projects.actions, getProjects", data: { user: session.user.id } }, "Fetching projects");

    const response = await fetch(getApiUrl("/projects"), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
      cache: "no-store",
      next: { tags: ["projects"] },
    });

    const body = await response.json();

    logger.info(
      { context: "projects.actions, getProjects", data: { user: session.user.id, status: response.status, body } },
      "Fetched projects response"
    );

    return {
      success: true,
      data: (body as Array<ProjectRaw>).map(ProjectEntity.fromJson),
    };
  } catch (error) {
    logger.error({ context: "projects.actions, getProjects", error: getErrorData(error) }, "Failed to fetch projects");
    return { success: false, message: Errors.SERVER_ERROR };
  }
};

export const getPlans: () => Promise<ServiceResponse<Array<Plan>>> = async () => {
  try {
    const session = await getSession();
    logger.info({ context: "projects.actions, getPlans", data: { user: session.user.id } }, "Fetching plans");

    const response = await fetch(getApiUrl("/payments/plans"), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
    });

    const body = (await response.json()) as Array<PlanRaw>;

    logger.info(
      { context: "projects.actions, getPlans", data: { user: session.user.id, status: response.status, body } },
      "Fetched plans response"
    );

    return {
      success: true,
      data: body.map(PlanEntity.fromJson),
    };
  } catch (error) {
    logger.error({ context: "projects.actions, getPlans", error: getErrorData(error) }, "Failed to fetch plans");
    return { success: false, message: Errors.SERVER_ERROR };
  }
};

export const addProject: (
  data: FormData
) => Promise<MutationResponse<"root" | "physicalName" | "logicalName" | "product" | "logo">> = async (
  data: FormData
) => {
  const physicalName = data.get("physical_name") as string;
  const logicalName = data.get("logical_name") as string;
  const logo = data.get("logo") as File;
  const product = data.get("product") as string;

  try {
    const session = await getSession();

    logger.info(
      {
        context: "projects.actions, addProject",
        data: { user: session.user.id, project: { physicalName, logicalName, logo, product } },
      },
      "Adding project"
    );

    const response = await fetch(getApiUrl("/projects"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.accessToken}`,
      },
      body: JSON.stringify({
        physical_name: physicalName,
        logical_name: logicalName,
        file_name: logo.name,
        product: product,
      }),
    });

    const body = (await response.json()) as { logo_url: string };

    if (response.status === 409) {
      logger.info(
        { context: "projects.actions, addProject", data: { user: session.user.id, status: response.status } },
        "Conflict while adding project"
      );
      return {
        success: false,
        errors: [
          {
            field: "physicalName",
            message: "This identifier is already in use.",
          },
        ],
      };
    }

    if (!response.ok) {
      logger.error(
        { context: "projects.actions, addProject", data: { user: session.user.id, status: response.status, body } },
        "Failed to add project"
      );
      throw new Error("Failed to create project");
    }

    logger.info(
      { context: "projects.actions, addProject", data: { user: session.user.id, status: response.status, body } },
      "Project added successfully"
    );

    const upload = await fetch(body.logo_url, {
      method: "PUT",
      body: logo,
    });
    const uploadBody = await upload.json();

    // TODO: delete project if logo upload fails
    if (!upload.ok) {
      logger.error(
        {
          context: "projects.actions, addProject",
          data: { user: session.user.id, status: upload.status, body: uploadBody },
        },
        "Failed to upload project logo"
      );

      throw new Error("Failed to upload logo");
    }

    logger.info(
      {
        context: "projects.actions, addProject",
        data: { user: session.user.id, status: upload.status, body: uploadBody },
      },
      "Project logo uploaded successfully"
    );

    revalidateTag("projects");
    redirect(`/${physicalName}/models`);
  } catch (error) {
    logger.error({ context: "projects.actions, addProject", error: getErrorData(error) }, "Failed to add project");

    return {
      success: false,
      errors: [{ field: "root", message: "An error has occurred, try again later." }],
    };
  }
};

export const updateProject: (project: string, logicalName: string) => Promise<MutationResponse<"root">> = async (
  project,
  logicalName
) => {
  try {
    const session = await getSession();
    logger.info(
      {
        context: "projects.actions, updateProject",
        data: { user: session.user.id, project, logicalName },
      },
      "Updating project"
    );

    const response = await fetch(getApiUrl(`/projects/${project}`), {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.accessToken}`,
      },
      body: JSON.stringify({ logical_name: logicalName }),
    });
    const body = await response.json();

    if (!response.ok) {
      logger.error(
        { context: "projects.actions, updateProject", data: { user: session.user.id, status: response.status, body } },
        "Failed to update project"
      );
      throw new Error("Failed to update project");
    }

    logger.info(
      { context: "projects.actions, updateProject", data: { user: session.user.id, status: response.status, body } },
      "Project updated successfully"
    );
    return { success: true };
  } catch (error) {
    logger.error(
      { context: "projects.actions, updateProject", error: getErrorData(error) },
      "Failed to update project"
    );
    return {
      success: false,
      errors: [{ field: "root", message: "An error has occurred, try again later." }],
    };
  }
};
