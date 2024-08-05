"use server";

import ModelEntity, { Model, ModelRaw } from "@/lib/entities/model.entity";
import { getSession } from "@/lib/session";
import { MutationResponse } from "@/lib/types/mutation-response.type";
import { ServiceResponse } from "@/lib/types/service-response.type";
import { filterObjectUndefinedValues, getApiUrl } from "@/lib/utils";
import { revalidateTag } from "next/cache";

export async function getModels(project: string): Promise<ServiceResponse<Array<Model>>> {
  try {
    const session = await getSession();
    if (!session) {
      throw new Error("User not authenticated");
    }

    const response = await fetch(getApiUrl(`/models`), {
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        project,
      },
      cache: "no-store",
      next: { tags: ["models"] },
    });

    const body = await response.json();

    if (!response.ok) {
      throw new Error("Failed to fetch models");
    }

    const data = (body as Array<ModelRaw>).map((model) => ModelEntity.fromJson(model));

    return { success: true, data };
  } catch (error) {
    return { success: false };
  }
}

export async function getModelByPhysicalName(project: string, model: string): Promise<ServiceResponse<Model>> {
  try {
    const session = await getSession();

    if (!session) {
      throw new Error("User not authenticated");
    }

    const response = await fetch(getApiUrl(`/models/${model}`), {
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        project,
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch model");
    }

    const body = (await response.json()) as ModelRaw;

    return { success: true, data: ModelEntity.fromJson(body) };
  } catch (error) {
    return { success: false };
  }
}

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

export async function updateModel(
  project: string,
  model: string,
  { name, description, section }: { name?: string; description?: string; section?: number }
): Promise<MutationResponse<"root">> {
  try {
    const session = await getSession();

    if (!session) {
      throw new Error("User not authenticated");
    }

    console.log(
      filterObjectUndefinedValues({
        name: name || null,
        description: description || null,
        section_id: section || null,
      })
    );

    const response = await fetch(getApiUrl(`/models/${model}`), {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.accessToken}`,
        project,
      },
      body: JSON.stringify(
        filterObjectUndefinedValues({
          logical_name: name || null,
          description: description || null,
          section_id: section || null,
        })
      ),
    });
    console.log(await response.json());

    if (!response.ok) {
      throw new Error("Failed to update model");
    }

    revalidateTag("models");
    return { success: true };
  } catch (error) {
    return { success: false, errors: [{ field: "root", message: "An error has occured, please try again." }] };
  }
}

export async function deleteModel(project: string, model: string): Promise<MutationResponse<"root">> {
  const session = await getSession();

  try {
    if (!session) {
      throw new Error("User not authenticated");
    }

    const response = await fetch(getApiUrl(`/models/${model}`), {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        project,
      },
    });

    if (!response.ok) {
      throw new Error("Failed to delete model");
    }

    revalidateTag("models");
    return { success: true };
  } catch (error) {
    return { success: false };
  }
}
