import type { LoaderFunction, MetaFunction } from "@remix-run/node";
import { json } from "@remix-run/node";
import { Outlet, useLoaderData } from "@remix-run/react";
import Statusbar from "~/components/layout/statusbar";
import type { UserType } from "~/interfaces/common";
import { getUser } from "~/services/user";
import { getAccessTokenAndPayload } from "~/utils/session.server";

type LoaderDataType = {
  user: UserType;
};

export const meta: MetaFunction = () => ({
  title: "Projects | Chow",
});

export const loader: LoaderFunction = async ({ request }) => {
  const { accessToken, payload } = await getAccessTokenAndPayload(request);
  const user = await getUser(parseInt(payload.sub!), accessToken);

  return json<LoaderDataType>({ user });
};

export default function Index() {
  const { user } = useLoaderData<LoaderDataType>();

  return (
    <div className="flex flex-col h-full w-screen overflow-x-hidden">
      <div>
        <Statusbar user={user} />
      </div>
      <div className="flex-grow">
        <Outlet />
      </div>
    </div>
  );
}
