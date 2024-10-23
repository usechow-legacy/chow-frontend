"use server";

import * as v from "valibot";
import { authActionClient } from "@/lib/safe-action";
import { createEntitySchema } from "@/schemas/entity.schema";
import { createEntity } from "@/lib/services/entities.service";
import EntityTypes from "@/lib/types/entity-types";

export const createEntityAction = authActionClient
  .metadata({ actionName: "createEntity", message: "Create entity" })
  .schema(createEntitySchema)
  .bindArgsSchemas<[project: v.StringSchema<string>, type: v.StringSchema<string>]>([
    v.string("Must provide a project physical name."),
    v.string("Must provide a valid entity type."),
  ])
  .action(async ({ parsedInput, bindArgsParsedInputs: [project, type], ctx: { token } }) => {
    return createEntity({ token, project, type: type as EntityTypes, entity: parsedInput });
  });
