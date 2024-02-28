import type { User } from "../common";
import type { FieldErrors } from "./fieldErrors";

export type SignupResponse = {
  success: boolean;
  user?: User;
  formError?: string;
  fieldErrors?: FieldErrors;
};
