import { LoaderFunction, MetaFunction, json } from "@remix-run/node";
import type {
  ProjectRawType,
  ProjectType,
} from "../../interfaces/projects.type";
import { buildApiLink } from "~/constants";
import { getAccessTokenAndPayload } from "~/utils/session.server";
import { Outlet, useLoaderData, useSearchParams } from "@remix-run/react";
import { Sidebar } from "~/components/layout";
import type { UserType } from "~/interfaces/common";
import SelectMediaDialog from "~/components/media/dialogs/selectMedia";
import Actions from "~/constants/actions.constants";
import AddMediaDialog from "~/components/media/dialogs/media";

type LoaderData = {
  user: UserType;
  url: string;
  project: ProjectRawType;
};

export const meta: MetaFunction = () => ({
  title: "Project | Chow",
});

export const loader: LoaderFunction = async ({ request, params }) => {
  const { accessToken, payload } = await getAccessTokenAndPayload(request);

  // Fetch user data
  const userResponse = await fetch(buildApiLink(`/admins/${payload.sub}`), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
  const user = await userResponse.json();

  // Fetch project data
  const response = await fetch(
    buildApiLink(`/projects/${params.projectSlug}`),
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );
  const project: ProjectRawType = await response.json();

  return json<LoaderData>({
    user,
    url: new URL(request.url).pathname,
    project,
  });
};

export default function Project() {
  const [searchParams] = useSearchParams();
  const { url, project } = useLoaderData<LoaderData>();

  return (
    <div className="flex flex-row w-full h-full">
      <Sidebar project={project} />
      <Outlet />

      {searchParams.get(Actions.SELECT_MEDIA) && (
        <SelectMediaDialog url={url} />
      )}

      {searchParams.get(Actions.ADD_MEDIA) && <AddMediaDialog url={url} />}
    </div>
  );
}
