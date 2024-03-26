import { z } from "zod";
import { regex } from "~/constants";

export const addProjectSchema = z.object({
  logicalName: z
    .string()
    .min(3, {
      message: "Il nome del progetto deve contenere almeno 3 caratteri.",
    })
    .max(50, {
      message: "Il nome del progetto può contenere al massimo 50 caratteri.",
    })
    .refine((value) => regex.alphanumeric.test(value), {
      message: "Il nome del progetto può contenere solo caratteri alfanumerici.",
    }),
  physicalName: z
    .string()
    .min(3, {
      message: "Il nome del progetto deve contenere almeno 3 caratteri.",
    })
    .max(50, {
      message: "Il nome del progetto può contenere al massimo 50 caratteri.",
    })
    .refine((value) => regex.slug.test(value), {
      message: "Il nome del progetto può contenere solo caratteri alfanumerici.",
    }),
  logo: z
    .custom<FileList>((value) => value instanceof FileList, {
      message: "Devi selezionare un file.",
    })
    .refine((value) => value.length > 0, {
      message: "Devi selezionare un file.",
    }),
  plan: z.string({ required_error: "Seleziona un piano", invalid_type_error: "Seleziona un piano" }).min(1, {
    message: "Seleziona un piano",
  }),
});

export type AddProjectSchemaType = z.infer<typeof addProjectSchema>;
