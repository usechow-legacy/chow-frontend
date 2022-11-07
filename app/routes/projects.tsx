import type { LoaderFunction, MetaFunction } from "@remix-run/node";
import { Outlet, useLoaderData } from "@remix-run/react";
import Statusbar from "~/components/layout/statusbar";
import { buildApiLink } from "~/constants";
import type { User } from "~/interfaces/common";
import { getAccessTokenAndPayload } from "~/utils/session.server";

type LoaderDataType = {
  user: User;
};

export const meta: MetaFunction = () => ({
  title: "Projects | Chow",
});

export const loader: LoaderFunction = async ({ request }) => {
  const { accessToken, payload } = await getAccessTokenAndPayload(request);

  const userResponse = await fetch(buildApiLink(`/admins/${payload.sub}`), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
  const user = await userResponse.json();

  return { user };
};

export default function Index() {
  const { user } = useLoaderData<LoaderDataType>();

  return (
    <div className="flex flex-col h-full">
      <div>
        <Statusbar user={user} />
      </div>
      <div className="flex-grow px-4 pt-4">
        <Outlet />
      </div>
    </div>
  );
}
