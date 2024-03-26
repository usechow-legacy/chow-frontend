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

export type CreateSubscriptionInput = {
  accessToken: string;
  email: string;
  projectPhysicalName: string;
  priceId: string;
};
export type CreateSubscription = ({
  priceId,
}: CreateSubscriptionInput) => Promise<ServiceResponse<{ url: string } | undefined>>;

export const createSubscription: CreateSubscription = async ({ accessToken, email, projectPhysicalName, priceId }) => {
  try {
    const response = await fetch(buildApiLink("/payments/subscription"), {
      method: "POST",
      body: JSON.stringify({
        project_physical_name: projectPhysicalName,
        price_id: priceId,
        email,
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
