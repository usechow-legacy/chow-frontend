import { isEqual } from "lodash";
import { buildApiLink } from "~/constants";
import Errors from "~/constants/errors.constants";
import { FieldTypes } from "~/data/fields.data";
import GenericError from "~/errors";
import type { ServiceResponse } from "~/interfaces/core.type";
import type { ModelType } from "~/interfaces/models/model.type";
import {
  executeValidation,
  validateNumber,
  validateString,
} from "~/validations/core.validation";

export type AddSectionType = ({
  token,
  project,
  body,
}: {
  token: string;
  project: string;
  body: FormData;
}) => Promise<ServiceResponse<unknown>>;

export type AddModelType = ({
  token,
  project,
  body,
}: {
  token: string;
  project: string;
  body: FormData;
}) => Promise<ServiceResponse<undefined | unknown | ModelType>>;

export type getModelsType = (token: string) => Promise<Array<{}>>;

export const addSection: AddSectionType = async ({ token, project, body }) => {
  const sectionFor = body.get("section_for") as "models" | "pages";
  const logicalName = body.get("logical_name") as string;
  const physicalName = body.get("physical_name") as string;

  const fieldErrors = {
    logicalName: validateString(logicalName, {
      required: {
        value: true,
        message: "Inserisci un nome per la sezione.",
      },
      minLength: {
        value: 3,
        message: "Il nome della sezione deve essere di almeno 3 caratteri.",
      },
      maxLength: {
        value: 64,
        message: "Il nome della sezione deve essere di massimo 50 caratteri.",
      },
    }),
  };

  try {
    executeValidation(fieldErrors);

    const response = await fetch(buildApiLink("/sections"), {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        project,
      },
      body: JSON.stringify({
        logical_name: logicalName,
        physical_name: physicalName,
        section_for: sectionFor.slice(0, -1),
      }),
    });

    if (isEqual(response.status, 201)) {
      return { success: true, data: undefined };
    }

    if (isEqual(response.status, 409)) {
      return {
        success: false,
        error: Errors.VALIDATION,
        data: {
          logicalName:
            "Esiste già una sezione con questo nome, scegline un altro.",
        },
      };
    }

    throw new Error("Error while creating section");
  } catch (error) {
    if (error instanceof GenericError) {
      return { success: false, error: error.name, data: error.data };
    }

    return {
      success: false,
      error: Errors.SERVER_ERROR,
      data: { logicalName: "Si è verificato un errore, riprova più tardi." },
    };
  }
};

export type DeleteSectionInputType = {
  token: string;
  project: string;
  body: FormData;
};

export type DeleteSectionType = ({
  token,
  project,
  body,
}: DeleteSectionInputType) => Promise<ServiceResponse<undefined | unknown>>;

export const deleteSection: DeleteSectionType = async ({
  token,
  project,
  body,
}) => {
  const id = Number.parseInt(body.get("id") as string);

  try {
    const response = await fetch(buildApiLink(`/sections/${id}`), {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        project,
      },
    });

    if (isEqual(response.status, 200)) {
      return { success: true, data: undefined };
    }

    throw new Error("Error while deleting section");
  } catch (error) {
    return {
      success: false,
      error: Errors.SERVER_ERROR,
      data: { generic: "Si è verificato un errore, riprova più tardi." },
    };
  }
};

export const addModel: AddModelType = async ({ token, project, body }) => {
  const logicalName = body.get("logical_name") as string;
  const physicalName = body.get("physical_name") as string;
  const description = body.get("description") as string;
  const sectionId = Number.parseInt(body.get("section") as string);

  try {
    const fieldErrors = {
      logicalName: validateString(logicalName, {
        required: {
          value: true,
          message: "Inserisci un nome valido.",
        },
        minLength: {
          value: 3,
          message: "Il nome del modello deve contenere almeno 3 caratteri.",
        },
        maxLength: {
          value: 64,
          message: "Il nome del modello può contenere massimo 64 caratteri.",
        },
      }),
      description: validateString(description, {
        required: {
          value: true,
          message: "Inserisci una descrizione valida.",
        },
        minLength: {
          value: 3,
          message:
            "la descrizione del modello deve contenere almeno 3 caratteri.",
        },
        maxLength: {
          value: 256,
          message:
            "la decrizione del modello può contenere massimo 256 caratteri.",
        },
      }),
    };

    executeValidation(fieldErrors);

    const response = await fetch(buildApiLink("/models"), {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        project,
      },
      body: JSON.stringify({
        logical_name: logicalName,
        physical_name: physicalName,
        description,
        section_id: sectionId,
      }),
    });

    if (isEqual(response.status, 201)) {
      return {
        success: true,
        data: undefined,
      };
    }

    if (isEqual(response.status, 409)) {
      return {
        success: false,
        error: Errors.VALIDATION,
        data: {
          logicalName:
            "Esiste già un modello con questo physical name, scegline un altro.",
        },
      };
    }

    throw new Error("Error while creating model");
  } catch (error) {
    if (error instanceof GenericError) {
      return { success: false, error: error.name, data: error.data };
    }

    return {
      success: false,
      error: Errors.SERVER_ERROR,
      data: { generic: "Si è verificato un errore, riprova più tardi." },
    };
  }
};

export type EditModelInputType = {
  token: string;
  project: string;
  body: FormData;
};

export type EditModelType = (
  input: EditModelInputType
) => Promise<ServiceResponse<undefined | unknown | ModelType>>;

export const editModel: EditModelType = async ({ token, project, body }) => {
  try {
    const physicalName = body.get("physical_name") as string;
    const logicalName = body.get("logical_name") as string;
    const description = body.get("description") as string;

    const fieldErrors = {
      logicalName: validateString(logicalName, {
        required: {
          value: true,
          message: "Inserisci un nome valido.",
        },
        minLength: {
          value: 3,
          message: "Il nome del modello deve contenere almeno 3 caratteri.",
        },
        maxLength: {
          value: 64,
          message: "Il nome del modello può contenere massimo 64 caratteri.",
        },
      }),
      description: validateString(description, {
        required: {
          value: true,
          message: "Inserisci una descrizione valida.",
        },
        minLength: {
          value: 3,
          message:
            "la descrizione del modello deve contenere almeno 3 caratteri.",
        },
        maxLength: {
          value: 256,
          message:
            "la decrizione del modello può contenere massimo 256 caratteri.",
        },
      }),
    };

    executeValidation(fieldErrors);

    const response = await fetch(buildApiLink(`/models/${physicalName}`), {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        project,
      },
      body: JSON.stringify({
        logical_name: logicalName,
        description,
      }),
    });

    if (isEqual(response.status, 200)) {
      return { success: true, data: await response.json() };
    }

    if (isEqual(response.status, 404)) {
      return { success: false, data: undefined, error: Errors.NOT_FOUND };
    }

    throw new Error("Error while editing model");
  } catch (error) {
    if (error instanceof GenericError) {
      return { success: false, error: error.name, data: error.data };
    }

    return { success: false, error: Errors.SERVER_ERROR, data: error };
  }
};

export type DeleteModelInputType = {
  token: string;
  project: string;
  model: string;
};

export type DeleteModelType = (
  input: DeleteModelInputType
) => Promise<ServiceResponse<undefined | unknown>>;

export const deleteModel: DeleteModelType = async ({
  token,
  project,
  model,
}) => {
  try {
    const response = await fetch(buildApiLink(`/models/${model}`), {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        project,
      },
    });

    if (isEqual(response.status, 200)) {
      return { success: true, data: undefined };
    }
    console.log({ STATUS: response.status });

    throw new Error("Error while deleting model");
  } catch (error) {
    return { success: false, error: Errors.SERVER_ERROR, data: error };
  }
};

export type AddFieldInputType = {
  token: string;
  project: string;
  body: FormData;
};

export type AddFieldType = ({
  token,
  project,
  body,
}: AddFieldInputType) => Promise<ServiceResponse<unknown>>;

export const addField: AddFieldType = async ({ token, project, body }) => {
  const modelId = Number.parseInt(body.get("model_id") as string);
  const logicalName = body.get("logical_name") as string;
  const physicalName = body.get("physical_name") as string;
  const description = body.get("description") as string;
  const fieldType = Number.parseInt(body.get("field_type") as string);
  // const required = Number.parseInt(body.get("required") as string);
  const multipleValues = Number.parseInt(body.get("multiple_values") as string);
  const relationModelId = Number.parseInt(
    body.get("relation_model_id") as string
  );
  const relationType = body.get("relation_type") as string;
  const relationLabelFieldId = Number.parseInt(
    body.get("relation_label_field_id") as string
  );
  const placeholder = body.get("placeholder") as string;
  const numberType = (body.get("number_type") as string)
    ? Number.parseInt(body.get("number_type") as string)
    : undefined;

  const fieldErrors = {
    logicalName: validateString(logicalName || "", {
      required: { value: true, message: "Inserisci un nome per questo campo." },
      minLength: {
        value: 3,
      },
      maxLength: {
        value: 255,
      },
    }),
    physicalName: validateString(physicalName || "", {
      required: {
        value: true,
        message: "Inserisci un identificator valido per questo campo.",
      },
      isSlug: {
        value: true,
        message: "Inserisci un identificatore valido per questo campo.",
      },
      minLength: {
        value: 3,
      },
      maxLength: {
        value: 255,
      },
    }),
    description: validateString(description || "", {
      required: {
        value: true,
        message: "Inserisci una descrizione valida per questo campo.",
      },
    }),
    placeholder:
      fieldType !== FieldTypes.MEDIA &&
      fieldType !== FieldTypes.RELATION &&
      validateString(placeholder || "", {
        required: {
          value: true,
          message: "Inserisci un placeholder valido per questo campo.",
        },
        minLength: {
          value: 3,
          message: "Il placeholder deve contenere almeno 3 caratteri.",
        },
        maxLength: {
          value: 255,
          message: "Il placeholder può contenere massimo 255 caratteri.",
        },
      }),
    relationModelId:
      fieldType === FieldTypes.RELATION &&
      validateNumber(relationModelId, {
        required: {
          value: true,
          message: "Seleziona un modello per questa relazione.",
        },
      }),
    relationLabelFieldId:
      fieldType === FieldTypes.RELATION &&
      validateNumber(relationLabelFieldId, {
        required: {
          value: true,
          message: "Seleziona un campo per questa relazione.",
        },
      }),
  };

  try {
    executeValidation(fieldErrors);
    const response = await fetch(buildApiLink("/models/fields"), {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        project,
      },
      body: JSON.stringify({
        logical_name: logicalName,
        physical_name: physicalName,
        description,
        type_id: numberType ? numberType : fieldType,
        required: true,
        model_id: modelId,
        multiple_values: !!multipleValues,
        relation_model_id: relationModelId,
        relation_type: relationType,
        relation_label_field_id: relationLabelFieldId,
        placeholder,
      }),
    });

    if (isEqual(response.status, 201)) {
      return { success: true, data: await response.json() };
    }

    if (isEqual(response.status, 409)) {
      return {
        success: false,
        error: Errors.VALIDATION,
        data: {
          logicalName:
            "Esiste già un campo con questo identificatore, scegline un altro.",
        },
      };
    }

    throw new GenericError({
      name: Errors.SERVER_ERROR,
      data: await response.json(),
    });
  } catch (error) {
    if (error instanceof GenericError) {
      return { success: false, error: error.name, data: error.data };
    }

    console.log({ message: `addField: ${token}`, error });
    return {
      success: false,
      error: Errors.SERVER_ERROR,
      data: {
        generic:
          "Si è verificato un errore durante la creazione del campo, riprova più tardi.",
      },
    };
  }
};

export type UpdateFieldInputType = {
  token: string;
  project: string;
  body: FormData;
};

export type UpdateFieldType = ({
  token,
  project,
  body,
}: UpdateFieldInputType) => Promise<ServiceResponse<unknown>>;

export const updateField: UpdateFieldType = async ({
  token,
  project,
  body,
}) => {
  // Devo poter modificare:
  // - logical_name
  // - description
  // - placeholder
  // - relation label field
  const model = body.get("model") as string;
  const field = body.get("field") as string;
  const logicalName = body.get("logical_name") as string;
  const description = body.get("description") as string;
  const placeholder = body.get("placeholder") as string;
  const fieldType = Number.parseInt(body.get("field_type") as string);
  const relationLabelFieldId = Number.parseInt(
    body.get("relation_label_field_id") as string
  );

  console.log({ fieldType });

  const fieldErrors = {
    logicalName: validateString(logicalName || "", {
      required: { value: true, message: "Inserisci un nome valido." },
      minLength: {
        value: 3,
        message: "Il nome del campo deve contenere almeno 3 caratteri.",
      },
      maxLength: {
        value: 255,
        message: "Il nome del campo può contenere massimo 255 caratteri.",
      },
    }),
    description: validateString(description || "", {
      required: { value: true, message: "Inserisci una descrizione valida." },
      minLength: {
        value: 3,
        message: "La descrizione del campo deve contenere almeno 3 caratteri.",
      },
      maxLength: {
        value: 255,
        message:
          "La descrizione del campo può contenere massimo 255 caratteri.",
      },
    }),
    placeholder:
      fieldType !== FieldTypes.MEDIA &&
      fieldType !== FieldTypes.RELATION &&
      validateString(placeholder || "", {
        required: {
          value: true,
          message: "Inserisci un placeholder valido per questo campo.",
        },
        minLength: {
          value: 3,
          message: "Il placeholder deve contenere almeno 3 caratteri.",
        },
        maxLength: {
          value: 255,
          message: "Il placeholder può contenere massimo 255 caratteri.",
        },
      }),
    relationLabelFieldId:
      fieldType === FieldTypes.RELATION &&
      validateNumber(relationLabelFieldId, {
        required: {
          value: true,
          message: "Seleziona un campo per questa relazione.",
        },
      }),
  };

  try {
    executeValidation(fieldErrors);

    const response = await fetch(
      buildApiLink(`/models/${model}/fields/${field}`),
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          project,
        },
        body: JSON.stringify({
          logical_name: logicalName,
          description: description,
          placeholder,
          field_id: relationLabelFieldId,
        }),
      }
    );

    if (response.status === 200) {
      return { success: true, data: undefined };
    }

    throw new Error("Error while updating field");
  } catch (error) {
    if (error instanceof GenericError) {
      return { success: false, error: error.name, data: error.data };
    }

    console.log({ message: `updateField: ${token}`, error });
    return {
      success: false,
      error: Errors.SERVER_ERROR,
      data: {
        generic:
          "Si è verificato un errore durante l'aggiornamento del campo, riprova più tardi.",
      },
    };
  }
};

export type DeleteFieldInputType = {
  token: string;
  project: string;
  model: string;
  field: string;
};

export type DeleteFieldType = ({
  token,
  project,
  model,
  field,
}: DeleteFieldInputType) => Promise<ServiceResponse<unknown>>;

export const deleteField: DeleteFieldType = async ({
  token,
  project,
  model,
  field,
}) => {
  try {
    console.log({ token, project, model, field });

    const response = await fetch(
      buildApiLink(`/models/${model}/fields/${field}`),
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          project,
        },
      }
    );

    if (response.status === 200) {
      return { success: true, data: undefined };
    }

    console.log({ STATUS: response.status });

    throw new Error("Error while deleting field");
  } catch (error) {
    if (error instanceof GenericError) {
      return { success: false, error: error.name, data: error.data };
    }

    console.log({ message: `deleteField: ${token}`, error });
    return {
      success: false,
      error: Errors.SERVER_ERROR,
      data: {
        generic:
          "Si è verificato un errore durante l'eliminazione del campo, riprova più tardi.",
      },
    };
  }
};

export type GetModelsType = ({
  token,
  project,
}: {
  token: string;
  project: string;
}) => Promise<Array<ModelType>>;

export const getModels: GetModelsType = async ({ token, project }) => {
  try {
    const response = await fetch(buildApiLink("/models"), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        project,
      },
    });

    return response.json();
  } catch (error) {
    console.log({ message: `getModels: ${token}`, error });
    throw error;
  }
};

export type GetModelInput = {
  token: string;
  project: string;
  model: string;
};
export type GetModel = (
  input: GetModelInput
) => Promise<ServiceResponse<ModelType>>;

export const getModel: GetModel = async ({ token, project, model }) => {
  try {
    const response = await fetch(buildApiLink(`/models/${model}`), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        project,
      },
    });

    return { success: true, data: await response.json() };
  } catch (error) {
    console.log({ message: `getModel: ${token}`, error });
    throw error;
  }
};
