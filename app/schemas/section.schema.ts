import { z } from "zod";
import { regex } from "~/constants";

export const addSectionSchema = z.object({
  logicalName: z
    .string()
    .min(3, {
      message: "The name of the section must contain at least 3 characters.",
    })
    .max(50, {
      message: "The name of the section must contain at most 50 characters.",
    })
    .refine((value) => regex.alphanumeric.test(value), {
      message: "The name of the section can only contain alphanumeric characters.",
    }),
  physicalName: z
    .string()
    .min(3, {
      message: "The name of the section must contain at least 3 characters.",
    })
    .max(50, {
      message: "The name of the section must contain at most 50 characters.",
    })
    .refine((value) => regex.slug.test(value), {
      message: "The name of the section can only contain alphanumeric characters.",
    }),
});

export type AddSectionSchemaType = z.infer<typeof addSectionSchema>;
