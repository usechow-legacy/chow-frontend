import type Errors from "~/constants/errors.constants";

export type ServiceResponse<T> = {
  success: boolean;
  data: T;
  error?: Errors;
};
