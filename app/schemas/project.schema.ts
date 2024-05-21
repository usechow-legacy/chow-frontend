import { z } from "zod";
import { regex } from "~/constants";

export const addProjectSchema = z.object({
  logicalName: z
    .string()
    .min(3, {
      message: "The name must contain at least 3 characters.",
    })
    .max(50, {
      message: "the name must contain at most 50 characters.",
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
  logo: z
    .custom<FileList>((value) => value instanceof FileList, {
      message: "Must select a file.",
    })
    .refine((value) => value.length > 0, {
      message: "Must select a file.",
    }),
  plan: z.string({ required_error: "Must select a plan.", invalid_type_error: "Must select a plan." }).min(1, {
    message: "Must select a plan.",
  }),
});

export type AddProjectSchemaType = z.infer<typeof addProjectSchema>;
