import { buildApiLink } from "~/constants";
import Errors from "~/constants/errors.constants";
import GenericError from "~/errors";
import { ServiceResponse } from "~/interfaces/core.type";
import logger from "~/utils/logger";

export type CreatePaymentIntentInput = {
  accessToken: string;
  planId: string;
};
export type CreatePaymentIntentResponse = {
  client_secret: string;
};
export type CreatePaymentIntent = ({
  planId,
}: CreatePaymentIntentInput) => Promise<ServiceResponse<CreatePaymentIntentResponse>>;

export const createPaymentIntent: CreatePaymentIntent = async ({ accessToken, planId }) => {
  try {
    const response = await fetch(buildApiLink("/payments/payment-intent"), {
      method: "POST",
      body: JSON.stringify({
        plan_id: planId,
      }),
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
    });
    const data = await response.json();

    if (response.status === 201) {
      return { success: true, data };
    }

    throw new GenericError({ name: Errors.SERVER_ERROR });
  } catch (error) {
    logger.error({
      message: "Si è verificato un errore durante la creazione del payment intent",
      error,
      data: { planId },
    });
    throw new GenericError({ name: Errors.SERVER_ERROR });
  }
};

export type ActivateProjectInput = {
  accessToken: string;
  sessionId: string;
};
export type ActivateProject = ({
  sessionId,
}: ActivateProjectInput) => Promise<ServiceResponse<{ project: string } | undefined>>;

export const activateProject: ActivateProject = async ({ accessToken, sessionId }) => {
  try {
    const response = await fetch(buildApiLink("/projects/activate"), {
      method: "POST",
      body: JSON.stringify({
        session_id: sessionId,
      }),
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
    });
    const data = await response.json();

    if (response.status === 201) {
      return { success: true, data };
    }

    logger.error({ message: "Si è verificato un errore durante la creazione della subscription", data });
    throw new GenericError({ name: Errors.SERVER_ERROR });
  } catch (error) {
    logger.error({
      message: "Si è verificato un errore durante la creazione della subscription",
      error,
    });
    throw new GenericError({ name: Errors.SERVER_ERROR });
  }
};

export type GetCustomerPortalInput = {
  accessToken: string;
  projectId: string;
};
export type GetCustomerPortalResponse = {
  url: string;
};
export type GetCustomerPortal = ({
  accessToken,
  projectId,
}: GetCustomerPortalInput) => Promise<ServiceResponse<GetCustomerPortalResponse>>;
export const getCustomerPortal: GetCustomerPortal = async ({ accessToken, projectId }) => {
  try {
    const response = await fetch(buildApiLink(`/payments/portal/${projectId}`), {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
    const { data } = await response.json();
    return { success: true, data: { url: data.url } };
  } catch (error) {
    logger.error({
      message: "Si è verificato un errore durante la creazione del customer portal",
      error,
      data: { projectId },
    });
    return { success: false, data: { url: "" } };
  }
};
