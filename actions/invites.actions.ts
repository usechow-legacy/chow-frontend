"use server";

import { ActionError, authActionClient } from "@/lib/safe-action";
import { getSession } from "@/lib/session";
import { getApiUrl } from "@/lib/utils";
import { inviteAdminSchema } from "@/schemas/invites.schemas";
import * as v from "valibot";

export const inviteAdmin = authActionClient
  .metadata({ actionName: "inviteAdmin", message: "Invite admin" })
  .schema(inviteAdminSchema)
  .bindArgsSchemas<[project: v.StringSchema<string>]>([v.string("Must provide a project physical name.")])
  .action(async ({ parsedInput, bindArgsParsedInputs: [project] }) => {
    const session = await getSession();

    const response = await fetch(getApiUrl(`/projects/${project}/invite`), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.accessToken}`,
      },
      body: JSON.stringify({ receiver_email: parsedInput.email }),
    });
    const body = await response.json();

    if (!response.ok) {
      throw new ActionError("Failed to invite admin", {
        success: false,
        request: { body: parsedInput },
        response: { status: response.status, body },
      });
    }

    return { success: true, response: { status: response.status, body } };
  });
