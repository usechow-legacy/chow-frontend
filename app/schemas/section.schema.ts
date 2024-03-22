import { z } from "zod";
import { regex } from "~/constants";

export const addSectionSchema = z.object({
  logicalName: z
    .string()
    .min(3, {
      message: "Il nome della sezione deve contenere almeno 3 caratteri.",
    })
    .max(50, {
      message: "Il nome della sezione può contenere al massimo 50 caratteri.",
    })
    .refine((value) => regex.alphanumeric.test(value), {
      message: "Il nome della sezione può contenere solo caratteri alfanumerici.",
    }),
  physicalName: z
    .string()
    .min(3, {
      message: "Il nome della sezione deve contenere almeno 3 caratteri.",
    })
    .max(50, {
      message: "Il nome della sezione può contenere al massimo 50 caratteri.",
    })
    .refine((value) => regex.slug.test(value), {
      message: "Il nome della sezione può contenere solo caratteri alfanumerici.",
    }),
});

export type AddSectionSchemaType = z.infer<typeof addSectionSchema>;
