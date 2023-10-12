import type { ActionFunction, LoaderFunction } from "@remix-run/node";
import { redirect, json } from "@remix-run/node";
import {
  Outlet,
  useLoaderData,
  useLocation,
  useNavigate,
  useSearchParams,
} from "@remix-run/react";
import { useEffect } from "react";
import AddModelOrPageDialog from "~/components/projects/dialogs/addModelOrPageDialog";
import ModelsSidebar from "~/components/models/sidebar";
import { buildApiLink } from "~/constants";
import Actions from "~/constants/actions.constants";
import type { SectionType } from "~/interfaces/models/section.type";
import { getAccessTokenAndPayload } from "~/utils/session.server";
import { addPage } from "~/services/pages.service";
import PageDialog from "~/components/pages/page.dialog";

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

export const action: ActionFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const body = await request.formData();
  const action = body.get("action");

  switch (action) {
    case Actions.ADD_PAGE: {
      const createdPage = await addPage({
        token: accessToken,
        project: params.projectSlug!,
        body,
      });

      return redirect(
        `/${params.projectSlug}/models/editor/${createdPage.physical_name}`
      );
    }
    default:
      throw new Error("Invalid action");
  }
};

export default function Pages() {
  const { url, sections } = useLoaderData<LoaderType>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.pathname && location.pathname.split("/").length === 4) {
      const splittedPathname = location.pathname.split("/");

      navigate(
        `/${splittedPathname[1]}/${splittedPathname[2]}/${splittedPathname[3]}`
      );
    }
  }, [location.pathname]);

  return (
    <div className="flex flex-row w-full h-full">
      <ModelsSidebar title="Pages" sections={sections} type="pages" />
      <Outlet />

      {searchParams.get(Actions.EDIT_PAGE) && <PageDialog title="About" />}

      {searchParams.get("action") === Actions.ADD_PAGE &&
        searchParams.get("section") !== undefined && (
          <AddModelOrPageDialog
            url={url}
            action={Actions.ADD_PAGE}
            section={{
              id: sections.find(
                (section) =>
                  section.id === parseInt(searchParams.get("section")!)
              )!.id,
              label: sections.find(
                (section) =>
                  section.id === parseInt(searchParams.get("section")!)
              )!.logical_name,
            }}
          />
        )}
    </div>
  );
}
