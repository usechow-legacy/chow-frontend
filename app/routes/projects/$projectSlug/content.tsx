import type { LoaderFunction } from "@remix-run/node";
import { json } from "@remix-run/node";
import { Outlet, useLoaderData } from "@remix-run/react";
import ModelsSidebar from "~/components/models/sidebar";
import { buildApiLink } from "~/constants";
import type { SectionType } from "~/interfaces/models/section.type";
import { getAccessTokenAndPayload } from "~/utils/session.server";

type LoaderType = {
  url: string;
  sections: Array<SectionType>;
};

export const loader: LoaderFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);

  const sectionsResponse = await fetch(buildApiLink(`/sections`), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      project: params.projectSlug!,
    },
  });
  const sections: Array<SectionType> = await sectionsResponse.json();

  return json<LoaderType>({
    url: new URL(request.url).pathname,
    sections,
  });
};

export default function Content() {
  const { sections } = useLoaderData<LoaderType>();

  return (
    <div className="flex flex-row w-full h-full">
      <ModelsSidebar title="Content" sections={sections} />
      <Outlet />
    </div>
  );
}
