import { Entity, EntityEntity, EntityRaw } from "../entities/entity.entity";
import { logger } from "../logger";
import { getSession } from "../session";
import { getApiUrl } from "../utils";
import EntityTypes from "../types/entity-types";

export const getEntities = async ({
  type,
  project,
}: {
  type: "models" | "pages";
  project: string;
}): Promise<Array<Entity>> => {
  const { accessToken: token } = await getSession();

  const response = await fetch(getApiUrl(`/${project}/entities/${type}`), {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-cache",
  });
  const body = await response.json();

  if (!response.ok) {
    logger.error({ message: "Error during entities fetch.", body });
    throw new Error("Error during entities fetch.");
  }

  return body.map((entity: EntityRaw) => EntityEntity.fromRaw(entity));
};

export const getEntityByName = async ({
  type,
  project,
  entityName,
}: {
  type: EntityTypes;
  project: string;
  entityName: string;
}): Promise<Entity> => {
  const { accessToken: token } = await getSession();

  const response = await fetch(getApiUrl(`/${project}/entities/${type}/${entityName}`), {
    headers: {
      Authorization: `Bearer ${token}`,
      cache: "no-cache",
    },
  });
  const body = await response.json();

  if (!response.ok) {
    logger.error({ message: "Error during entity fetch.", body });
    throw new Error("Error during entity fetch.");
  }

  return EntityEntity.fromRaw(body);
};
