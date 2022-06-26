import type { ActionFunction } from "@remix-run/node";
import { redirect } from "@remix-run/node";
import { Form, useActionData, useTransition } from "@remix-run/react";
import { isEqual } from "lodash";
import { Button } from "~/components/ui";
import { Input } from "~/components/ui/input";
import { generateApiLink } from "~/constants";
import type { TokenAndPayloadType } from "~/utils/session.server";
import { requireUserTokenAndPayload } from "~/utils/session.server";

type ActionData = {
  formError?: string;
  fieldErrors?: { logical_name?: string; physical_name?: string };
  fields?: { logical_name?: string; physical_name?: string };
};

export const action: ActionFunction = async ({ request }) => {
  const { token }: TokenAndPayloadType = await requireUserTokenAndPayload(
    request
  );

  const body = await request.formData();
  const logical_name = body.get("logical_name") as string;
  const physical_name = body.get("physical_name") as string;

  const response = await fetch(generateApiLink("/projects"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ logical_name, physical_name }),
  });

  if (isEqual(response.status, 409)) {
    return {
      fieldErrors: { physical_name: "Un progetto con questo nome già esiste." },
    };
  }
  const data = await response.json();

  return redirect(`/projects/${data.id}`);
};

export default function CreateProject() {
  const actionData = useActionData<ActionData>();
  const transition = useTransition();
  const loading = transition.state === "submitting";

  return (
    <div className="flex flex-col items-center justify-center w-full h-full space-y-4">
      <h1 className="text-2xl font-bold text-center">Crea progetto</h1>
      <Form method="post" className="flex flex-col space-y-2 w-96">
        <fieldset disabled={loading}>
          <div className="space-y-4">
            <div className="flex flex-col space-y-1">
              <Input
                name="logical_name"
                type="text"
                label="Nome"
                placeholder="Nome del progetto"
                defaultValue={actionData?.fields?.logical_name}
              />
              {actionData?.fieldErrors?.logical_name && (
                <span className="text-sm text-red-500">
                  {actionData.fieldErrors.logical_name}
                </span>
              )}
            </div>

            <div>
              <div className="flex flex-col space-y-2">
                <div className="flex flex-col space-y-1">
                  <Input
                    name="physical_name"
                    type="text"
                    label="Nome fisico"
                    placeholder="Nome autogenerato"
                    defaultValue={actionData?.fields?.logical_name}
                  />
                  {actionData?.fieldErrors?.physical_name && (
                    <span className="text-sm text-red-500">
                      {actionData.fieldErrors.physical_name}
                    </span>
                  )}
                </div>

                {actionData?.formError && (
                  <span className="text-sm text-red-500">
                    {actionData.formError}
                  </span>
                )}
              </div>
            </div>
          </div>
        </fieldset>
        <Button
          variant="primary"
          type="submit"
          disabled={loading}
          loading={loading}
        >
          Crea progetto
        </Button>
      </Form>
    </div>
  );
}
