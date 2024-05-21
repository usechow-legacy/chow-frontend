import { z } from "zod";
import { regex } from "~/constants";

export const modelSchema = z.object({
  logicalName: z
    .string()
    .min(3, {
      message: "The name must contain at least 3 characters.",
    })
    .max(50, {
      message: "The name must contain at most 50 characters.",
    })
    .refine((value) => regex.alphanumeric.test(value), {
      message: "The name can contain only alphanumeric characters.",
    }),
  physicalName: z
    .string()
    .min(3, {
      message: "The name must contain at least 3 characters.",
    })
    .max(50, {
      message: "The name must contain at most 50 characters.",
    })
    .refine((value) => regex.slug.test(value), {
      message: "The name can contain only alphanumeric characters.",
    }),
  description: z
    .string({
      required_error: "The description must contain at least 3 characters.",
    })
    .min(3, {
      message: "The description must contain at least 3 characters.",
    })
    .max(255, {
      message: "the description must contain at most 255 characters.",
    }),
  section: z
    .string({
      required_error: "Must select a section.",
    })
    .refine((value) => !isNaN(parseInt(value)), {
      message: "Must select a section.",
    }),
});

export type ModelSchemaType = z.infer<typeof modelSchema>;
