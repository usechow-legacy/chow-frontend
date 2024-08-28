import { fieldSchemas } from "@/schemas/content.schemas";
import { type ClassValue, clsx } from "clsx";
import slugify from "slugify";
import { twMerge } from "tailwind-merge";
import * as v from "valibot";
import { Field } from "./entities/field.entity";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getApiUrl(path: string): string {
  return `${process.env.API_URL}/v1${path}`;
}

export function getValueSlug(value: string): string {
  if (!value || value === "") {
    return "";
  }

  return slugify(value.replaceAll(" ", "_").toLowerCase(), {
    remove: /[^a-z0-9_]/g,
    trim: true,
  });
}

export function filterObjectUndefinedValues(input: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(Object.entries(input).filter(([k, v]) => v));
}

export function getErrorData(error: unknown): Record<string, unknown> {
  if (error instanceof Error) {
    return {
      name: error.name,
      message: error.message,
      stack: error.stack,
    };
  }

  return {
    name: "UnknownError",
    message: String(error),
  };
}

const getFieldFormatter = (field: Field) => {
  let formatter = fieldSchemas[field.type](field.logicalName);

  if (field.required) {
    return v.optional(formatter, `${field.logicalName} is required.`);
  }
};

export const getContentValidator = (fields: Array<Field>) => {
  let schema = v.object({});
  fields?.forEach((field) => {
    schema = v.object({
      ...schema.entries,
      [field.physicalName]: getFieldFormatter(field),
    });
  });

  return schema;
};

export const validateContentInput = (fields: Array<Field>, values: Record<string, unknown>) => {
  let schema = v.object({});
  fields?.forEach((field) => {
    schema = v.object({
      ...schema.entries,
      [field.physicalName]: getFieldFormatter(field),
    });
  });

  const result = v.safeParse(schema, values);

  if (result.issues) {
    return { ...result, issues: v.flatten(result.issues) };
  }

  return result;
};
