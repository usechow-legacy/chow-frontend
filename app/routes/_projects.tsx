import type { LoaderFunction, MetaFunction } from "@remix-run/node";
import { json } from "@remix-run/node";
import { Outlet, useLoaderData } from "@remix-run/react";
import InviteDialog from "~/components/invites/invite.dialog";
import Statusbar from "~/components/layout/statusbar";
import TeamDialog from "~/components/projects/Team.dialog";
import type { UserType } from "~/interfaces/common";
import { getUser } from "~/services/user";
import { getAccessTokenAndPayload } from "~/utils/session.server";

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

      {/* <InviteDialog /> */}
      {<TeamDialog />}
    </div>
  );
}
