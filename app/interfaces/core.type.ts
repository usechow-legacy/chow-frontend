import Actions from "~/constants/actions.constants";
import type Errors from "~/constants/errors.constants";

export type ServiceResponse<T> = {
  success: boolean;
  data: T;
  error?: Errors | string | unknown;
  action?: Actions;
};

export type DialogState = {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
};
