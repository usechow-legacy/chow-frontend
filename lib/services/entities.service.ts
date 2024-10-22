import { Entity, EntityEntity, EntityRaw } from "../entities/entity.entity";
import { logger } from "../logger";
import { getSession } from "../session";
import { getApiUrl } from "../utils";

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
