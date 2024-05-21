import * as EmailValidator from "email-validator";
import Errors from "~/constants/errors.constants";
import GenericError from "~/errors";

type ValidationParamType<T = boolean | undefined> = {
  value: T;
  message?: string;
};

export type ExecuteValidationInputType = {
  [key: string]: string | false;
};

export type ExecuteValidationType = (fields: ExecuteValidationInputType) => void;

/**
 * This functions gets an object with the fields validated and returns an object with only the fields with errors.
 *
 * @param fields An object with the fields validated.
 * @returns void.
 */
export const executeValidation: ExecuteValidationType = (fields) => {
  const errors: { [key: string]: string } = {};
  for (const [key, value] of Object.entries(fields)) {
    if (value) {
      errors[key] = value;
    } else {
      errors[key] = "";
    }
  }

  if (Object.values(errors).some((value) => value !== "")) {
    throw new GenericError({ name: Errors.VALIDATION, data: errors });
  }
};

export type ValidateStringInputType = {
  required?: ValidationParamType;
  isEmail?: ValidationParamType;
  isSlug?: ValidationParamType;
  minLength?: ValidationParamType<number>;
  maxLength?: ValidationParamType<number>;
};

export type ValidateStringType = (value: string, config: ValidateStringInputType) => string | false;

/**
 * This function validates a string with the given configuration.
 *
 * @param value String to validate.
 * @param config Validation configuration.
 * @returns Error message or false if the string is valid.
 */
export const validateString: ValidateStringType = (value, config) => {
  if (config.required?.value && !value) {
    return config.required.message || "This field is required.";
  }

  if (config.isEmail?.value && !EmailValidator.validate(value)) {
    return config.isEmail.message || "Enter a valid email address.";
  }

  if (config.isSlug?.value && !/^[a-z0-9-_]+$/.test(value)) {
    return config.isSlug.message || "Enter a valid slug.";
  }

  if (config.minLength?.value && config.minLength.value > value.length) {
    return config.minLength.message || `This field must contain at least ${config.minLength.value} characters.`;
  }

  if (config.maxLength?.value && config.maxLength.value < value.length) {
    return config.maxLength.message || `This field must contain at most ${config.maxLength.value} characters.`;
  }

  return false;
};

export type ValidateNumberInputType = {
  required?: ValidationParamType;
};

export type ValidateNumberType = (value: number, config: ValidateNumberInputType) => string | false;

export const validateNumber: ValidateNumberType = (value, config) => {
  if (config.required?.value && !value) {
    return config.required.message || "Enter a number.";
  }

  return false;
};

export type ValidateFileTypeInputType = {
  required?: ValidationParamType;
};
export type ValidateFileType = (value: File | undefined, config: ValidateFileTypeInputType) => string | false;

export const validateFile: ValidateFileType = (value, config) => {
  if (config.required?.value) {
    if (!value || value.size === 0) {
      return config.required.message || "Select a file.";
    }
  }

  return false;
};

export type ValidateArrayInputType = {
  required?: ValidationParamType;
  minLength?: ValidationParamType<number>;
  maxLength?: ValidationParamType<number>;
};

export type ValidateArrayType<T> = (value: Array<T>, config: ValidateArrayInputType) => string | false;

export const validateArray: ValidateArrayType<unknown> = (value, config) => {
  if (config.required?.value && !value.length) {
    return config.required.message || "Select at least one item.";
  }

  if (config.minLength?.value && config.minLength.value > value.length) {
    return config.minLength.message || `Select at least ${config.minLength.value} items.`;
  }

  if (config.maxLength?.value && config.maxLength.value < value.length) {
    return config.maxLength.message || `Select at most ${config.maxLength.value} items.`;
  }

  return false;
};
