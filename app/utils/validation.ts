import validator from "validator";
import { isNaN } from "lodash";
import { validations } from "~/constants";

export type ValidateFieldType<T> = (value: T) => string | undefined;

export const validateFirstname = (firstname: string) => {
  if (
    !validator.isLength(firstname, {
      min: validations.firstname.length.min,
    })
  ) {
    return `Il nome deve contenere almeno ${validations.firstname.length.min} caratteri.`;
  }

  if (
    !validator.isLength(firstname, {
      max: validations.firstname.length.max,
    })
  ) {
    return `Il nome può contenere massimo ${validations.firstname.length.max} caratteri.`;
  }

  if (!validator.isAlpha(firstname)) {
    return "Il nome può contenere solo lettere.";
  }
};

export const validateLastname = (lastname: string) => {
  if (
    !validator.isLength(lastname, {
      min: validations.lastname.length.min,
    })
  ) {
    return `Il cognome deve contenere almeno ${validations.lastname.length.min} caratteri.`;
  }

  if (
    !validator.isLength(lastname, {
      max: validations.lastname.length.max,
    })
  ) {
    return `Il cognome può contenere massimo ${validations.lastname.length.max} caratteri.`;
  }

  if (!validator.isAlpha(lastname)) {
    return "Il cognome può contenere solo lettere.";
  }
};

export const validateName = (firstname: string, lastname: string) => {
  if (validateFirstname(firstname)) {
    return validateFirstname(firstname);
  }

  if (validateLastname(lastname)) {
    return validateLastname(lastname);
  }
};

export const validateEmail = (email: string) => {
  if (!validator.isEmail(email)) {
    return "Inserisci un indirizzo email valido.";
  }
};

export const validatePassword = (password: string) => {
  if (
    !validator.isLength(password, {
      min: validations.password.length.min,
    })
  ) {
    return `La password deve contenere almeno ${validations.password.length.min} caratteri.`;
  }

  if (
    !validator.isLength(password, {
      max: validations.password.length.max,
    })
  ) {
    return `La password può contenere massimo ${validations.password.length.max} caratteri.`;
  }
};

export const validatePasswordConfirmation = (
  password: string,
  passwordConfirmation: string
) => {
  if (password !== passwordConfirmation) {
    return "Le password non corrispondono.";
  }
};

export const validateLogicalName: ValidateFieldType<string | undefined> = (
  logicalName
) => {
  if (!logicalName) {
    return "Compila questo campo.";
  }

  if (logicalName.length < 3) {
    return "Questo campo deve contenere almeno 3 caratteri.";
  }

  if (logicalName.length > 255) {
    return "Questo campo può contenere massimo 50 caratteri.";
  }
};

export const validatePhysicalName: ValidateFieldType<string> = (
  logicalName
) => {
  if (!logicalName) {
    return "Compila questo campo.";
  }

  if (logicalName.length < 3) {
    return "Questo campo deve contenere almeno 3 caratteri.";
  }

  if (logicalName.length > 255) {
    return "Questo campo può contenere massimo 50 caratteri.";
  }
};

export const validateVerificationCode = (verificationCode: string) => {
  if (!verificationCode) {
    return "Inserisci il codice di verifica.";
  }

  if (isNaN(verificationCode)) {
    return "Il codice di verifica può contenere solo numeri.";
  }

  if (verificationCode.length < 6) {
    return "Il codice di verifica deve contenere almeno 6 caratteri.";
  }
};
