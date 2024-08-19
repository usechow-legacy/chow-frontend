"use server";

import { logger } from "@/lib/logger";
import { getSession } from "@/lib/session";
import { MutationResponse } from "@/lib/types/mutation-response.type";
import { ServiceResponse } from "@/lib/types/service-response.type";
import { getApiUrl, getErrorData } from "@/lib/utils";

export async function getContent(
  project: string,
  model: string
): Promise<ServiceResponse<Array<Record<string, unknown>>>> {
  try {
    const session = await getSession();

    const projResponse = await fetch(getApiUrl(`/projects/${project}`), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
      cache: "no-store",
    });

    const apiKey = (await projResponse.json()).api_key;

    logger.info({ context: "content.actions, getContent", data: { project, model } }, "Fetching content");

    const response = await fetch(getApiUrl(`/content/${model}`), {
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        "x-api-key": apiKey,
      },
    });
    const body = await response.json();

    if (!response.ok) {
      logger.error(
        { context: "content.actions, getContent", data: { status: response.status, body } },
        "Failed to fetch content"
      );
      throw new Error("Failed to fetch content");
    }

    logger.info({ context: "content.actions, getContent", data: { body } }, "Fetched content");

    return { success: true, data: body.data };
  } catch (error) {
    logger.error({ context: "content.actions, getContent", error: getErrorData(error) }, "Error fetching content");
    return { success: false };
  }
}

export async function getRelationContent(
  project: string,
  field: string
): Promise<ServiceResponse<Array<Record<string, unknown>>>> {
  try {
    const session = await getSession();

    const projResponse = await fetch(getApiUrl(`/projects/${project}`), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
      cache: "no-store",
    });

    const apiKey = (await projResponse.json()).api_key;

    logger.info(
      { context: "content.actions, getRelationContent", data: { project, field } },
      "Fetching relation content"
    );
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
      logger.error(
        { context: "content.actions, getRelationContent", data: { status: response.status, body } },
        "Failed to fetch relation content"
      );
      throw new Error("Failed to fetch relation content");
    }

    logger.info({ context: "content.actions, getRelationContent", data: { body } }, "Fetched relation content");
    return {
      success: true,
      data: body.data,
    };
  } catch (error) {
    logger.error(
      { context: "content.actions, getRelationContent", error: getErrorData(error) },
      "Error fetching relation content"
    );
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

    const projResponse = await fetch(getApiUrl(`/projects/${project}`), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
      cache: "no-store",
    });

    const apiKey = (await projResponse.json()).api_key;

    logger.info({ context: "content.actions, addContent", data: { project, model, values } }, "Adding content");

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
      logger.error(
        { context: "content.actions, addContent", data: { status: response.status, body } },
        "Failed to add content"
      );
      throw new Error("Failed to fetch relation content");
    }

    logger.info({ context: "content.actions, addContent", data: { body } }, "Added content");

    return {
      success: true,
      data: body.data,
    };
  } catch (error) {
    logger.error({ context: "content.actions, addContent", error: getErrorData(error) }, "Error adding content");
    return { success: false };
  }
}
