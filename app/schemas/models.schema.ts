import { z } from "zod";
import { regex } from "~/constants";

export const modelSchema = z.object({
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
  description: z
    .string({
      required_error: "Inserisci una descrizione.",
    })
    .min(3, {
      message: "La descrizione della sezione deve contenere almeno 3 caratteri.",
    })
    .max(255, {
      message: "La descrizione della sezione può contenere al massimo 255 caratteri.",
    }),
  section: z
    .string({
      required_error: "Seleziona una sezione.",
    })
    .refine((value) => !isNaN(parseInt(value)), {
      message: "Seleziona una sezione.",
    }),
});

export type ModelSchemaType = z.infer<typeof modelSchema>;
