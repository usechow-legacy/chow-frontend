import type { ActionFunction } from "@remix-run/node";
import Actions from "~/constants/actions.constants";
import { sendInvite } from "~/services/projects.service";
import { getAccessTokenAndPayload } from "~/utils/session.server";
import { validateEmail } from "~/utils/validation";

export const action: ActionFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const body = await request.formData();
  const action = body.get("action");

  switch (action) {
    case Actions.SEND_INVITES: {
      const project = body.get("project");
      const email = body.get("email");

      const emailValidation = validateEmail(email as string);

      if (emailValidation) {
        return {
          success: false,
          error: emailValidation,
          data: { email },
        };
      }

      const response = await sendInvite({
        token: accessToken,
        project: project as string,
        email: email as string,
      });

      return response;
    }

    default:
      throw new Error(`Invalid action: ${action}`);
  }
};
