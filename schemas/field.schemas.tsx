import { RelationType } from "@/lib/enums/relation-type.enum";
import * as v from "valibot";

export const createFieldSchema = v.object({
  logicalName: v.pipe(
    v.string("Name must be a valid string."),
    v.trim(),
    v.nonEmpty("Name cannot be empty."),
    v.minLength(2, "Name must be at least 2 characters long."),
    v.maxLength(50, "Name must be at most 50 characters long."),
  ),
  physicalName: v.pipe(
    v.string("Identifier must be a valid string."),
    v.trim(),
    v.nonEmpty("Identifier cannot be empty."),
    v.minLength(2, "Identifier must be at least 2 characters long."),
    v.maxLength(50, "Identifier must be at most 50 characters long."),
  ),
  description: v.pipe(
    v.string("Description must be a valid string."),
    v.trim(),
    v.nonEmpty("Description cannot be empty."),
    v.minLength(1, "Description must be at least 1 character long."),
    v.maxLength(25, "Description must be at most 25 characters long."),
  ),
  placeholder: v.union([
    v.literal(""),
    v.pipe(
      v.string("Placeholder must be a valid string."),
      v.trim(),
      v.minLength(3, "Placeholder must be at least 3 characters long."),
      v.maxLength(50, "Placeholder must be at most 50 characters long."),
    ),
  ]),
  isDecimal: v.optional(v.boolean()),
  isMultiple: v.boolean("Is multiple must be a boolean."),
  destinationModel: v.optional(v.string()),
  displayField: v.optional(v.string()),
  relationType: v.optional(v.enum(RelationType)),
  sourceField: v.optional(v.string()),
});

export const updateFieldSchema = createFieldSchema;

export const deleteFieldSchema = v.object({ field: v.string("Must provide a field physical name.") });
