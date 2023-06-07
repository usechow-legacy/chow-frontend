import type { LoaderFunction, MetaFunction } from "@remix-run/node";
import { json } from "@remix-run/node";
import { Outlet, useLoaderData, useSearchParams } from "@remix-run/react";
import InviteDialog from "~/components/invites/invite.dialog";
import Statusbar from "~/components/layout/statusbar";
import Actions from "~/constants/actions.constants";
import type { UserType } from "~/interfaces/common";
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

      {searchParams.get(Actions.READ_INVITES) && <InviteDialog url={url} />}
    </div>
  );
}
