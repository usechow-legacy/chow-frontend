import type {
  ActionFunction,
  LoaderFunction,
  MetaFunction,
} from "@remix-run/node";
import { json } from "@remix-run/node";
import { Outlet, useLoaderData, useSearchParams } from "@remix-run/react";
import InviteDialog from "~/components/invites/invite.dialog";
import Statusbar from "~/components/layout/statusbar";
import Actions from "~/constants/actions.constants";
import type { UserType } from "~/interfaces/common";
import { sendInvite } from "~/services/projects.service";
import { getUser } from "~/services/user";
import { getAccessTokenAndPayload } from "~/utils/session.server";

type LoaderDataType = {
  user: UserType;
  url: string;
};

export const meta: MetaFunction = () => ({
  title: "Projects | Chow",
});

export const loader: LoaderFunction = async ({ request }) => {
  const { accessToken, payload } = await getAccessTokenAndPayload(request);
  const user = await getUser(parseInt(payload.sub!), accessToken);

  return json<LoaderDataType>({
    user,
    url: new URL(request.url).pathname,
  });
};

export const action: ActionFunction = async ({ request, params }) => {
  const { accessToken, payload } = await getAccessTokenAndPayload(request);
  const body = await request.formData();
  const action = body.get("action");

  switch (action) {
    case Actions.READ_INVITES: {
      const project = body.get("project");
      const email = body.get("email");

      const data = await sendInvite({
        token: accessToken,
        project: project as string,
        email: email as string,
      });
      console.log({ data });

      return {};
    }

    default:
      throw new Error(`Invalid action: ${action}`);
  }
};

export default function Index() {
  const [searchParams] = useSearchParams();
  const { user, url } = useLoaderData<LoaderDataType>();

  return (
    <div className="flex flex-col h-full w-screen overflow-x-hidden">
      <div>
        <Statusbar user={user} />
      </div>
      <div className="flex-grow">
        <Outlet />
      </div>

      {searchParams.get(Actions.READ_INVITES) && (
        <InviteDialog
          url={url}
          project={searchParams.get(Actions.READ_INVITES)!}
        />
      )}
    </div>
  );
}
