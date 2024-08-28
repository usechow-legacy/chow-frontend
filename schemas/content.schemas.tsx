import * as v from "valibot";
import { FieldType } from "@/lib/enums/field-type.enum";

export const fieldSchemas = {
  [FieldType.TEXT]: (name: string) =>
    v.pipe(v.string(`${name} must be a valid string.`), v.trim(), v.nonEmpty(`${name} cannot be empty.`)),
  [FieldType.RICH_TEXT]: (name: string) =>
    v.pipe(v.string(`${name} must be a valid string.`), v.trim(), v.nonEmpty(`${name} cannot be empty.`)),
  [FieldType.EMAIL]: (name: string) => v.string("string"),
  [FieldType.NUMBER]: (name: string) => v.number("number"),
  [FieldType.DECIMAL_NUMBER]: (name: string) => v.number("number"),
  [FieldType.DATE]: (name: string) => v.date("date"),
  [FieldType.HIDDEN_TEXT]: (name: string) => v.string("string"),
  [FieldType.MEDIA]: (name: string) => v.array(v.string("string")),
  [FieldType.RELATION]: (name: string) => v.array(v.string("string")),
  [FieldType.BOOLEAN]: (name: string) => v.boolean("boolean"),
};
