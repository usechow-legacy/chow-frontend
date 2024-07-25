"use server";

import SectionEntity, { Section, SectionRaw } from "@/lib/entities/section.entity";
import { Errors } from "@/lib/enums/errors.enum";
import { getSession } from "@/lib/session";
import { ServiceResponse } from "@/lib/types/service-response.type";
import { getApiUrl } from "@/lib/utils";

export const getSections: (project: string) => Promise<ServiceResponse<Array<Section>>> = async (project) => {
  const session = await getSession();

  try {
    if (!session) {
      throw new Error("User not authenticated");
    }

    const response = await fetch(getApiUrl(`/sections`), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        project,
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
