import * as v from "valibot";
import { FieldType } from "@/lib/enums/field-type.enum";

type FieldSchemaInput = {
  name: string;
  required: boolean;
};

export const fieldSchemas = {
  [FieldType.TEXT]: (config: FieldSchemaInput) =>
    v.pipe(
      v.string(`${config.name} must be a valid string.`),
      v.trim(),
      config.required ? v.nonEmpty(`${config.name} cannot be empty.`) : v.empty()
    ),
  [FieldType.RICH_TEXT]: (config: FieldSchemaInput) =>
    v.pipe(
      v.string(`${config.name} must be a valid string.`),
      v.trim(),
      config.required ? v.nonEmpty(`${config.name} cannot be empty.`) : v.empty()
    ),
  [FieldType.EMAIL]: (config: FieldSchemaInput) => {
    const schema = v.pipe(
      v.string(`${config.name} must be a valid email address.`),
      v.trim(),
      v.email(`${config.name} must be a valid email address.`)
    );

    if (config.required) {
      return v.optional(schema, undefined);
    }

    return schema;
  },
  [FieldType.NUMBER]: (config: FieldSchemaInput) => v.number("number"),
  [FieldType.DECIMAL_NUMBER]: (config: FieldSchemaInput) => v.number("number"),
  [FieldType.DATE]: (config: FieldSchemaInput) => v.date("date"),
  [FieldType.HIDDEN_TEXT]: (config: FieldSchemaInput) => v.string("string"),
  [FieldType.MEDIA]: (config: FieldSchemaInput) => v.array(v.string("string")),
  [FieldType.RELATION]: (config: FieldSchemaInput) => v.array(v.string("string")),
  [FieldType.BOOLEAN]: (config: FieldSchemaInput) => v.boolean("boolean"),
};
