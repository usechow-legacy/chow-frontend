import { RelationTypes } from "~/constants/relationTypes.constants";
import { FieldTypes } from "~/data/fields.data";
import { type FieldType } from "~/interfaces/fields/field.type";
import {
  executeValidation,
  validateArray,
  validateNumber,
  validateString,
} from "~/validations/core.validation";

export const generateRandomSmallHash = () => {
  return (Math.random() + 1).toString(36).substring(7);
};

type ValidateContentDataInputType = {
  data: FormData;
  fields: Array<FieldType>;
};

type ValidateContentDataType = (input: ValidateContentDataInputType) => {
  [key: string]: unknown;
};

export const validateContentData: ValidateContentDataType = ({
  data,
  fields,
}) => {
  const result: { [key: string]: unknown } = {};
  const fieldErrors: { [key: string]: string | false } = {};

  fields.forEach((field) => {
    switch (field.type) {
      case FieldTypes.TEXT: {
        fieldErrors[field.physical_name] = validateString(
          data.get(field.physical_name) as string,
          {
            required: {
              value: field.required,
            },
          }
        );
        result[field.physical_name] = data.get(field.physical_name) as string;
        break;
      }

      case FieldTypes.FORMATTED_TEXT: {
        fieldErrors[field.physical_name] = validateString(
          data.get(field.physical_name) as string,
          {
            required: {
              value: field.required,
            },
          }
        );
        result[field.physical_name] = data.get(field.physical_name) as string;
        break;
      }

      case FieldTypes.EMAIL: {
        fieldErrors[field.physical_name] = validateString(
          data.get(field.physical_name) as string,
          {
            required: {
              value: field.required,
            },
            isEmail: {
              value: true,
            },
          }
        );
        result[field.physical_name] = data.get(field.physical_name) as string;
        break;
      }

      case FieldTypes.HIDDEN_TEXT: {
        fieldErrors[field.physical_name] = validateString(
          data.get(field.physical_name) as string,
          {
            required: {
              value: field.required,
            },
          }
        );
        result[field.physical_name] = data.get(field.physical_name) as string;
        break;
      }

      case FieldTypes.NUMBER:
      case FieldTypes.DECIMAL_NUMBER: {
        fieldErrors[field.physical_name] = validateNumber(
          Number.parseFloat(data.get(field.physical_name) as string),
          {
            required: {
              value: field.required,
            },
          }
        );
        result[field.physical_name] = Number.parseFloat(
          data.get(field.physical_name) as string
        );
        break;
      }

      case FieldTypes.DATE: {
        fieldErrors[field.physical_name] = validateString(
          data.get(field.physical_name) as string,
          {
            required: {
              value: field.required,
            },
          }
        );
        result[field.physical_name] = data.get(field.physical_name) as string;
        break;
      }

      case FieldTypes.MEDIA: {
        const mediaArray = (data.get(field.physical_name) as string)
          .split(",")
          .map((media) => Number.parseInt(media))
          .filter((media) => !isNaN(media));

        fieldErrors[field.physical_name] = validateArray(mediaArray, {
          required: {
            value: field.required,
          },
          maxLength: !field.multiple_values
            ? {
                value: 1,
                message: "Questo campo può contenere solo un file.",
              }
            : undefined,
        });

        result[field.physical_name] = mediaArray;
        break;
      }

      case FieldTypes.RELATION: {
        console.log({ relation: data.get(field.physical_name) as string });

        fieldErrors[field.physical_name] = validateNumber(
          Number.parseInt(data.get(field.physical_name) as string),
          {
            required: {
              value: field.required,
            },
          }
        );

        if (field.relation.relation_type === RelationTypes.MANY_TO_MANY) {
          result[field.physical_name] = (
            data.get(field.physical_name) as string
          ).split(",");
        } else {
          result[field.physical_name] = [
            (result[field.physical_name] = Number.parseInt(
              data.get(field.physical_name) as string
            )),
          ];
        }

        break;
      }

      default: {
        console.log(field);
        throw new Error("Field type not found");
      }
    }
  });

  executeValidation(fieldErrors);

  return result;
};
