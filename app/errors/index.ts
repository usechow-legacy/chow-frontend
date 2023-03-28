import type Errors from "~/constants/errors.constants";

type GenericErrorInputType<T> = {
  name: Errors;
  message?: string;
  data?: T;
};

export default class GenericError<T> extends Error {
  message: string;
  name: Errors;
  data: T | undefined;

  constructor(values: GenericErrorInputType<T>) {
    super(values.message);
    this.message = values.message || "Generic error";
    this.name = values.name;
    this.data = values.data;
  }
}
