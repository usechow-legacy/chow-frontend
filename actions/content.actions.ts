"use server";

import { getSession } from "@/lib/session";
import { MutationResponse } from "@/lib/types/mutation-response.type";
import { ServiceResponse } from "@/lib/types/service-response.type";
import { getApiUrl } from "@/lib/utils";

export async function getContent(
  project: string,
  model: string
): Promise<ServiceResponse<Array<Record<string, unknown>>>> {
  try {
    const session = await getSession();

    if (!session) {
      throw new Error("User not authenticated");
    }

    const projResponse = await fetch(getApiUrl(`/projects/${project}`), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
      cache: "no-store",
    });

    const apiKey = (await projResponse.json()).api_key;

    const response = await fetch(getApiUrl(`/content/${model}`), {
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        "x-api-key": apiKey,
      },
    });
    const body = await response.json();

    return { success: true, data: body.data };
  } catch (error) {
    return { success: false };
  }
}

export async function getRelationContent(
  project: string,
  field: string
): Promise<ServiceResponse<Array<Record<string, unknown>>>> {
  try {
    const session = await getSession();

    if (!session) {
      throw new Error("User not authenticated");
    }

    const projResponse = await fetch(getApiUrl(`/projects/${project}`), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
      cache: "no-store",
    });

    const apiKey = (await projResponse.json()).api_key;

    const response = await fetch(getApiUrl(`/content/relation/${field}`), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        "x-api-key": apiKey,
      },
      cache: "no-store",
    });

    const body = await response.json();

    if (!response.ok) {
      throw new Error("Failed to fetch relation content");
    }

    return {
      success: true,
      data: body.data,
    };
  } catch (error) {
    return { success: false };
  }
}

export async function addContent(
  project: string,
  model: string,
  values: Record<string, string | number | Array<number>>
): Promise<MutationResponse<string>> {
  try {
    const session = await getSession();

    if (!session) {
      throw new Error("User not authenticated");
    }

    const projResponse = await fetch(getApiUrl(`/projects/${project}`), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
      cache: "no-store",
    });

    const apiKey = (await projResponse.json()).api_key;
    console.log(values);

    const response = await fetch(getApiUrl(`/content/${model}`), {
      method: "POST",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        "Content-Type": "application/json",
        "x-api-key": apiKey,
      },
      body: JSON.stringify(values),
      cache: "no-store",
    });

    const body = await response.json();

    if (!response.ok) {
      console.log(body);
      throw new Error("Failed to fetch relation content");
    }

    return {
      success: true,
      data: body.data,
    };
  } catch (error) {
    return { success: false };
  }
}
