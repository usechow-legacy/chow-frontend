"use server";

import { getSession } from "@/lib/session";
import { MutationResponse } from "@/lib/types/mutation-response.type";
import { getApiUrl } from "@/lib/utils";
import { revalidateTag } from "next/cache";

export async function addModel({
  project,
  physicalName,
  logicalName,
  description,
  section,
}: {
  project: string;
  physicalName: string;
  logicalName: string;
  description: string;
  section: number;
}): Promise<MutationResponse<"root" | "physicalName", { physicalName: string }>> {
  const session = await getSession();

  try {
    if (!session) {
      throw new Error("User not authenticated");
    }

    const response = await fetch(getApiUrl(`/models`), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.accessToken}`,
        project,
      },
      body: JSON.stringify({
        physical_name: physicalName,
        logical_name: logicalName,
        description,
        section_id: section,
      }),
    });

    const body = await response.json();

    if (response.status === 409) {
      return {
        success: false,
        errors: [{ field: "physicalName", message: "A model with this identifier already exists." }],
      };
    }

    if (!response.ok) {
      throw new Error(body);
    }

    revalidateTag("models");
    return { success: true, data: { physicalName: body.physical_name } };
  } catch (error) {
    return { success: false, errors: [{ field: "root", message: "An error has occured, please try again." }] };
  }
}
