import { RelationType } from "@/lib/enums/relation-type.enum";
import { z } from "zod";

export const createFieldSchema = z.object({
  logicalName: z
    .string({ message: "Name must be a valid string." })
    .min(2, "Name must be at least 2 characters long.")
    .max(50, "Name must be at most 50 characters long."),
  physicalName: z
    .string({ message: "Identifier must be a valid string." })
    .min(2, "Identifier must be at least 2 characters long.")
    .max(50, "Identifier must be at most 50 characters long."),
  description: z
    .string({
      message: "Description must be a valid string.",
    })
    .min(1, "Description must be at least 1 character long.")
    .max(255, "Description must be at most 255 characters long."),
  placeholder: z.string({ message: "Placeholder must be a valid string." }).optional(),
  isDecimal: z.boolean().optional(),
  isMultiple: z.boolean().optional(),
  destinationModel: z.string().optional(),
  displayField: z.string().optional(),
  relationType: z.nativeEnum(RelationType).optional(),
});

export const updateFieldSchema = z.object({
  logicalName: z
    .string({ message: "Name must be a valid string." })
    .min(2, "Name must be at least 2 characters long.")
    .max(50, "Name must be at most 50 characters long."),
  description: z
    .string({
      message: "Description must be a valid string.",
    })
    .min(1, "Description must be at least 1 character long.")
    .max(255, "Description must be at most 255 characters long."),
  placeholder: z.string({ message: "Placeholder must be a valid string." }).optional(),
});
