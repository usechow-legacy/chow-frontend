import { z } from "zod";
import { regex } from "~/constants";
import { MediaTypes } from "~/constants/mediaTypes.constants";
import { NumberTypes } from "~/constants/numberTypes.constants";
import { RelationTypes } from "~/constants/relationTypes.constants";
import { FieldTypes } from "~/data/fields.data";

export const fieldSchema = z
  .object({
    fieldType: z.number(),
    logicalName: z
      .string()
      .min(3, {
        message: "Il nome del campo deve contenere almeno 3 caratteri.",
      })
      .max(50, {
        message: "Il nome del campo può contenere al massimo 50 caratteri.",
      })
      .refine((value) => regex.alphanumeric.test(value), {
        message: "Il nome del campo può contenere solo caratteri alfanumerici.",
      }),
    physicalName: z
      .string()
      .min(3, {
        message: "Il nome del campo deve contenere almeno 3 caratteri.",
      })
      .max(50, {
        message: "Il nome del campo può contenere al massimo 50 caratteri.",
      })
      .refine((value) => regex.slug.test(value), {
        message: "Il nome del campo può contenere solo caratteri alfanumerici.",
      }),
    description: z
      .string({
        required_error: "Inserisci una descrizione.",
      })
      .min(3, {
        message: "La descrizione del campo deve contenere almeno 3 caratteri.",
      })
      .max(255, {
        message: "La descrizione del campo può contenere al massimo 255 caratteri.",
      }),
    placeholder: z.string().optional(),
    decimalNumber: z.string().optional(),
    multipleValues: z.string().optional(),
    relationModel: z.string().optional(),
    relationLabel: z.string().optional(),
    relationType: z.string().optional(),
  })
  .superRefine((data, context) => {
    switch (data.fieldType) {
      case FieldTypes.TEXT:
      case FieldTypes.FORMATTED_TEXT:
      case FieldTypes.EMAIL:
      case FieldTypes.HIDDEN_TEXT:
      case FieldTypes.DATE:
      case FieldTypes.NUMBER:
      case FieldTypes.DECIMAL_NUMBER: {
        if (!data.placeholder) {
          context.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Il placeholder è obbligatorio per questo campo.",
            path: ["placeholder"],
          });
        }

        if (data.placeholder && data.placeholder.length < 3) {
          context.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Il placeholder deve contenere almeno 3 caratteri.",
            path: ["placeholder"],
          });
        }

        if (data.placeholder && data.placeholder.length > 50) {
          context.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Il placeholder può contenere massimo 50 caratteri.",
            path: ["placeholder"],
          });
        }

        if (data.fieldType === FieldTypes.NUMBER || data.fieldType === FieldTypes.DECIMAL_NUMBER) {
          if (!data.decimalNumber) {
            context.addIssue({
              code: z.ZodIssueCode.custom,
              message: "Seleziona il tipo di numero.",
              path: ["decimalNumber"],
            });
          }

          if (data.decimalNumber !== NumberTypes.INTEGER && data.decimalNumber !== NumberTypes.DECIMAL) {
            context.addIssue({
              code: z.ZodIssueCode.custom,
              message: "Seleziona il tipo di numero.",
              path: ["decimalNumber"],
            });
          }
        }

        return true;
      }

      case FieldTypes.MEDIA: {
        if (!data.multipleValues) {
          context.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Seleziona il tipo di media.",
            path: ["multipleValues"],
          });
        }

        if (data.multipleValues !== MediaTypes.SINGLE && data.multipleValues !== MediaTypes.MULTIPLE) {
          context.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Seleziona il tipo di media.",
            path: ["multipleValues"],
          });
        }

        return true;
      }

      case FieldTypes.RELATION: {
        if (!data.relationModel) {
          context.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Seleziona un modello.",
            path: ["relationModel"],
          });
        }

        if (isNaN(parseInt(data.relationModel!))) {
          context.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Seleziona un modello.",
            path: ["relationModel"],
          });
        }

        if (!data.relationLabel) {
          context.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Seleziona un campo.",
            path: ["relationLabel"],
          });
        }

        if (isNaN(parseInt(data.relationLabel!))) {
          context.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Seleziona un campo.",
            path: ["relationLabel"],
          });
        }

        if (!data.relationType) {
          context.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Seleziona il tipo della relazione.",
            path: ["relationType"],
          });
        }

        if (
          data.relationType !== RelationTypes.ONE_TO_ONE &&
          data.relationType !== RelationTypes.ONE_TO_MANY &&
          data.relationType !== RelationTypes.MANY_TO_MANY
        ) {
          context.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Seleziona il tipo della relazione.",
            path: ["relationType"],
          });
        }
      }
    }

    return true;
  });

export type FieldSchemaType = z.infer<typeof fieldSchema>;
