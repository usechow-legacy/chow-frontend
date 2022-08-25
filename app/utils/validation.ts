import emailValidator from "email-validator";
import { isNaN } from "lodash";

export const validateFirstname = (firstname: string) => {
  if (firstname.length < 3) {
    return "Il nome deve contenere almeno 3 caratteri.";
  }
};

export const validateLastname = (lastname: string) => {
  if (lastname.length < 3) {
    return "Il cognome deve contenere almeno 3 caratteri.";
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

export const validateUsername = (username: string) => {
  if (username.length < 3) {
    return "Il nome utente deve contenere almeno 3 caratteri.";
  }
};

export const validateEmail = (email: string) => {
  if (!emailValidator.validate(email)) {
    return "Inserisci un indirizzo email valida.";
  }
};

export const validatePassword = (password: string) => {
  if (password.length < 6) {
    return "La password deve contenere almeno 6 caratteri.";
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

export const validateLogicalName = (logicalName: string) => {
  if (logicalName.length < 3) {
    return "Il nome deve contenere almeno 3 caratteri.";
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
