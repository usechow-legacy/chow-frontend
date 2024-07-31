"use server";

import PlanEntity, { Plan, PlanRaw } from "@/lib/entities/plan.entity";
import ProjectEntity, { Project, ProjectRaw } from "@/lib/entities/project.entity";
import { Errors } from "@/lib/enums/errors.enum";
import { getSession } from "@/lib/session";
import { MutationResponse } from "@/lib/types/mutation-response.type";
import { ServiceResponse } from "@/lib/types/service-response.type";
import { getApiUrl } from "@/lib/utils";
import { revalidateTag } from "next/cache";
import { redirect } from "next/navigation";

export const getProjects: () => Promise<ServiceResponse<Array<Project>>> = async () => {
  const session = await getSession();

  if (!session) {
    throw new Error("User not authenticated");
  }

  try {
    const response = await fetch(getApiUrl("/projects"), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
      cache: "no-store",
      next: { tags: ["projects"] },
    });

    const body = (await response.json()) as Array<ProjectRaw>;

    return {
      success: true,
      data: body.map(ProjectEntity.fromJson),
    };
  } catch (error) {
    return { success: false, message: Errors.SERVER_ERROR };
  }
};

export const getPlans: () => Promise<ServiceResponse<Array<Plan>>> = async () => {
  const session = await getSession();

  if (!session) {
    throw new Error("User not authenticated");
  }
  try {
    const response = await fetch(getApiUrl("/payments/plans"), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
    });

    const body = (await response.json()) as Array<PlanRaw>;

    return {
      success: true,
      data: body.map(PlanEntity.fromJson),
    };
  } catch (error) {
    return { success: false, message: Errors.SERVER_ERROR };
  }
};

export const addProject: (
  data: FormData
) => Promise<MutationResponse<"root" | "physicalName" | "logicalName" | "product" | "logo">> = async (
  data: FormData
) => {
  const session = await getSession();

  if (!session) {
    throw new Error("User not authenticated");
  }

  const physicalName = data.get("physical_name") as string;
  const logicalName = data.get("logical_name") as string;
  const logo = data.get("logo") as File;
  const product = data.get("product") as string;

  try {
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
      throw new Error("Failed to create project");
    }

    const upload = await fetch(body.logo_url, {
      method: "PUT",
      body: logo,
    });

    // TODO: delete project if logo upload fails
    if (!upload.ok) {
      throw new Error("Failed to upload logo");
    }
  } catch (error) {
    return {
      success: false,
      errors: [{ field: "root", message: "An error has occurred, try again later." }],
    };
  }

  revalidateTag("projects");
  redirect(`/${physicalName}/models`);
};

export const getProjectByPhysicalName: (physicalName: string) => Promise<ServiceResponse<Project>> = async (
  physicalName: string
) => {
  const session = await getSession();

  if (!session) {
    throw new Error("User not authenticated");
  }

  try {
    const response = await fetch(getApiUrl(`/projects/${physicalName}`), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
    });

    const body = (await response.json()) as ProjectRaw;

    return {
      success: true,
      data: ProjectEntity.fromJson(body),
    };
  } catch (error) {
    return { success: false, message: Errors.SERVER_ERROR };
  }
};

export const updateProject: (
  projectPhysicalName: string,
  projectLogicalName: string
) => Promise<MutationResponse<"root" | "logicalName">> = async (
  projectPhysicalName: string,
  projectLogicalName: string
) => {
  const session = await getSession();

  if (!session) {
    throw new Error("User not authenticated");
  }

  try {
    const response = await fetch(getApiUrl(`/projects/${projectPhysicalName}`), {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.accessToken}`,
      },
      body: JSON.stringify({
        logical_name: projectLogicalName,
      }),
    });

    if (response.status === 200) {
      revalidateTag("settings");
      return { success: true, data: undefined };
    }

    return { success: false, message: Errors.SERVER_ERROR };
  } catch (error) {
    return { success: false, message: Errors.SERVER_ERROR };
  }
};

export const updateLogo: (
  projectPhysicalName: string,
  FormData: FormData
) => Promise<MutationResponse<"root" | "logo">> = async (projectPhysicalName: string, formData: FormData) => {
  const session = await getSession();

  if (!session) {
    throw new Error("User not authenticated");
  }

  try {
    const presignedUrlResponse = await fetch(getApiUrl(`/projects/${projectPhysicalName}/logo`), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
    });

    const { filename, url } = await presignedUrlResponse.json();

    if (!filename || !url) {
      throw new Error("An error occurred while updating project logo, please try again");
    }

    const logo = formData.get("logo") as File;

    const fileResponse = await fetch(url, {
      method: "PUT",
      body: logo,
    });

    if (!fileResponse || fileResponse.status !== 200) {
      throw new Error("An error occurred while updating project logo, please try again");
    }

    const response = await fetch(getApiUrl(`/projects/${projectPhysicalName}/logo`), {
      method: "PATCH",
      body: JSON.stringify({
        filename,
      }),
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        "Content-Type": "application/json",
      },
    });

    if (response.status === 204) {
      revalidateTag("settings");
      return { success: true, data: undefined };
    }

    throw new Error("Unexpected error during logo update");
  } catch (error) {
    return { success: false, message: Errors.SERVER_ERROR };
  }
};
