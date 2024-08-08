"use server";

import SectionEntity, { Section, SectionRaw } from "@/lib/entities/section.entity";
import { Errors } from "@/lib/enums/errors.enum";
import { getSession } from "@/lib/session";
import { MutationResponse } from "@/lib/types/mutation-response.type";
import { ServiceResponse } from "@/lib/types/service-response.type";
import { getApiUrl } from "@/lib/utils";
import { revalidateTag } from "next/cache";

export const getSections: (project: string) => Promise<ServiceResponse<Array<Section>>> = async (project) => {
  const session = await getSession();

  try {
    if (!session) {
      throw new Error("User not authenticated");
    }

    const response = await fetch(getApiUrl(`/sections/${project}`), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
      cache: "no-store",
      next: { tags: ["sections", "models"] },
    });

    const body = await response.json();
    if (!response.ok) {
      throw new Error(body.message);
    }

    const data = (body as Array<SectionRaw>).map((section) => SectionEntity.fromJson(section));

    return {
      success: true,
      data,
    };
  } catch (error) {
    console.log(error);
    return { success: false, message: Errors.SERVER_ERROR };
  }
};

export const addSection: (
  project: string,
  logicalName: string,
  physicalName: string
) => Promise<MutationResponse<"root", Section>> = async (project, logicalName, physicalName) => {
  try {
    const session = await getSession();
    if (!session) {
      throw new Error("User not authenticated");
    }

    const response = await fetch(getApiUrl(`/sections`), {
      method: "POST",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        "Content-Type": "application/json",
        project,
      },
      body: JSON.stringify({ logical_name: logicalName, physical_name: physicalName, section_for: "model" }),
    });

    const body = await response.json();

    if (!response.ok) {
      throw new Error("Failed to add section");
    }

    revalidateTag("sections");
    return { success: true, data: SectionEntity.fromJson(body.data) };
  } catch (error) {
    return { success: false, errors: [{ field: "root", message: "An error occured, try again later." }] };
  }
};

export const updateSection: (
  project: string,
  id: number,
  logicalName: string
) => Promise<MutationResponse<"root">> = async (project, id, name) => {
  try {
    const session = await getSession();
    if (!session) {
      throw new Error("User not authenticated");
    }

    const response = await fetch(getApiUrl(`/sections/${project}/${id}`), {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ logical_name: name }),
    });

    const body = await response.json();

    if (!response.ok) {
      throw new Error("Failed to update section");
    }

    revalidateTag("sections");
    return { success: true };
  } catch (error) {
    return { success: false };
  }
};

export const deleteSection: (project: string, id: number) => Promise<MutationResponse<"root">> = async (
  project,
  id
) => {
  try {
    const session = await getSession();
    if (!session) {
      throw new Error("User not authenticated");
    }

    const response = await fetch(getApiUrl(`/sections/${project}/${id}`), {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
    });

    const body = await response.json();
    console.log(body);

    if (!response.ok) {
      throw new Error("Failed to delete section");
    }

    revalidateTag("sections");
    return { success: true };
  } catch (error) {
    return { success: false };
  }
};
