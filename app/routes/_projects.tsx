import type {
  ActionFunction,
  LoaderFunction,
  MetaFunction,
} from "@remix-run/node";
import { json } from "@remix-run/node";
import { Outlet, useLoaderData } from "@remix-run/react";
import InviteDialog from "~/components/invites/invite.dialog";
import Statusbar from "~/components/layout/statusbar";
import Actions from "~/constants/actions.constants";
import type { UserType } from "~/interfaces/common";
import { sendInvite } from "~/services/projects.service";
import { getUser } from "~/services/user";
import { getAccessTokenAndPayload } from "~/utils/session.server";
import { validateEmail } from "~/utils/validation";

type LoaderDataType = {
  user: UserType;
  url: string;
};

export const meta: MetaFunction = () => [
  {
    title: "Projects | Chow",
  },
];

export const loader: LoaderFunction = async ({ request }) => {
  const { accessToken, payload } = await getAccessTokenAndPayload(request);
  const user = await getUser(parseInt(payload.sub!), accessToken);

  return json<LoaderDataType>({
    user,
    url: new URL(request.url).pathname,
  });
};

export const action: ActionFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);

  const body = await request.formData();
  const action = body.get("action");

  console.log({ action });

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

      console.log({ response });

      return response;
    }

    default:
      throw new Error(`Invalid action: ${action}`);
  }
};

export default function Index() {
  const { user } = useLoaderData<LoaderDataType>();

  return (
    <div className="flex flex-col w-screen h-full overflow-x-hidden">
      <div>
        <Statusbar user={user} />
      </div>
      <div className="flex-grow">
        <Outlet />
      </div>

      <InviteDialog />
    </div>
  );
}
