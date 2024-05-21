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
        message: "The name must contain at least 3 characters.",
      })
      .max(50, {
        message: "The name must contain at most 50 characters.",
      })
      .refine((value) => regex.alphanumeric.test(value), {
        message: "Il nome del campo può contenere solo caratteri alfanumerici.",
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
        message: "Il nome del campo può contenere solo caratteri alfanumerici.",
      }),
    description: z
      .string({
        required_error: "The description must contain at least 3 characters.",
      })
      .min(3, {
        message: "The description must contain at least 3 characters.",
      })
      .max(255, {
        message: "The description must contain at most 255 characters.",
      }),
    placeholder: z.string().optional(),
    numberType: z.string().optional(),
    mediaType: z.string().optional(),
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
            message: "The placeholder is required.",
            path: ["placeholder"],
          });
        }

        if (data.placeholder && data.placeholder.length < 3) {
          context.addIssue({
            code: z.ZodIssueCode.custom,
            message: "The placeholder must contain at least 3 characters.",
            path: ["placeholder"],
          });
        }

        if (data.placeholder && data.placeholder.length > 50) {
          context.addIssue({
            code: z.ZodIssueCode.custom,
            message: "The placeholder must contain at most 50 characters.",
            path: ["placeholder"],
          });
        }

        if (data.fieldType === FieldTypes.NUMBER || data.fieldType === FieldTypes.DECIMAL_NUMBER) {
          if (!data.numberType) {
            context.addIssue({
              code: z.ZodIssueCode.custom,
              message: "Select the number type.",
              path: ["numberType"],
            });
          }

          if (data.numberType !== NumberTypes.INTEGER && data.numberType !== NumberTypes.DECIMAL) {
            context.addIssue({
              code: z.ZodIssueCode.custom,
              message: "Select the number type.",
              path: ["numberType"],
            });
          }
        }

        return true;
      }

      case FieldTypes.MEDIA: {
        if (!data.mediaType) {
          context.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Select the media type.",
            path: ["mediaType"],
          });
        }

        if (data.mediaType !== MediaTypes.SINGLE && data.mediaType !== MediaTypes.MULTIPLE) {
          context.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Select the media type.",
            path: ["mediaType"],
          });
        }

        return true;
      }

      case FieldTypes.RELATION: {
        if (!data.relationModel) {
          context.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Select a model.",
            path: ["relationModel"],
          });
        }

        if (isNaN(parseInt(data.relationModel!))) {
          context.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Select a model.",
            path: ["relationModel"],
          });
        }

        if (!data.relationLabel) {
          context.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Select a field.",
            path: ["relationLabel"],
          });
        }

        if (isNaN(parseInt(data.relationLabel!))) {
          context.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Select a field.",
            path: ["relationLabel"],
          });
        }

        if (!data.relationType) {
          context.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Select the relation type.",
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
            message: "Select the relation type.",
            path: ["relationType"],
          });
        }
      }
    }

    return true;
  });

export type FieldSchemaType = z.infer<typeof fieldSchema>;
