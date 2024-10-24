"use server";

import * as v from "valibot";
import { authActionClient } from "@/lib/safe-action";
import { createEntitySchema, updateEntityLogicalNameSchema } from "@/schemas/entity.schema";
import { createEntity, updateEntity } from "@/lib/services/entities.service";
import EntityTypes from "@/lib/types/entity-types";
import { revalidateTag } from "next/cache";

export const createEntityAction = authActionClient
  .metadata({ actionName: "createEntity", message: "Create entity" })
  .schema(createEntitySchema)
  .bindArgsSchemas<[project: v.StringSchema<string>, type: v.StringSchema<string>]>([
    v.string("Must provide a project physical name."),
    v.string("Must provide a valid entity type."),
  ])
  .action(async ({ parsedInput, bindArgsParsedInputs: [project, type], ctx: { token } }) => {
    const entity = await createEntity({ token, project, type: type as EntityTypes, entity: parsedInput });
    revalidateTag("entities");

    return entity;
  });

export const updateEntityNameAction = authActionClient
  .metadata({
    actionName: "updateEntityLogicalName",
    message: "Update entity logical name",
  })
  .schema(updateEntityLogicalNameSchema)
  .bindArgsSchemas<[project: v.StringSchema<string>, type: v.StringSchema<string>, name: v.StringSchema<string>]>([
    v.string("Must provide a project physical name."),
    v.string("Must provide a valid entity type."),
    v.string("Must be a valid entity name."),
  ])
  .action(async ({ parsedInput: { logicalName }, bindArgsParsedInputs: [project, type, name], ctx: { token } }) => {
    const entity = await updateEntity({
      token,
      project,
      type: type as EntityTypes,
      entityPhysicalName: name,
      data: { logicalName },
    });

    return entity;
  });
