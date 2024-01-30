import { FieldTypes } from "~/data/fields.data";
import { type FieldType } from "~/interfaces/fields/field.type";
import {
  executeValidation,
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
  // validare data e ritornare un oggetto con i dati validati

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
        fieldErrors[field.physical_name] = validateNumber(
          Number.parseInt(data.get(field.physical_name) as string),
          {
            required: {
              value: field.required,
            },
          }
        );
        result[field.physical_name] = Number.parseInt(
          data.get(field.physical_name) as string
        );
        break;
      }

      case FieldTypes.RELATION: {
        fieldErrors[field.physical_name] = validateNumber(
          Number.parseInt(data.get(field.physical_name) as string),
          {
            required: {
              value: field.required,
            },
          }
        );
        result[field.physical_name] = Number.parseInt(
          data.get(field.physical_name) as string
        );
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
