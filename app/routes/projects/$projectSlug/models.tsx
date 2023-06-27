import type { ActionFunction, LoaderFunction } from "@remix-run/node";
import { redirect } from "@remix-run/node";
import { json } from "@remix-run/node";
import {
  Outlet,
  useLoaderData,
  useLocation,
  useNavigate,
  useSearchParams,
} from "@remix-run/react";
import { useEffect } from "react";
import AddModelDialog from "~/components/models/editor/dialogs/addModel";
import AddSectionDialog from "~/components/models/editor/dialogs/addSection";
import ModelsSidebar from "~/components/models/sidebar";
import { buildApiLink } from "~/constants";
import Actions from "~/constants/actions.constants";
import type { SectionType } from "~/interfaces/models/section.type";
import { addModel, addSection } from "~/services/models.service";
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

export const action: ActionFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const body = await request.formData();
  const action = body.get("action");

  switch (action) {
    case Actions.ADD_SECTION:
      const logicalName = body.get("logical_name") as string;
      const physicalName = body.get("physical_name") as string;

      await addSection({
        token: accessToken,
        project: params.projectSlug!,
        logicalName,
        physicalName,
        sectionFor: "model",
      });
      return redirect(`/projects/${params.projectSlug}/models`);

    case Actions.ADD_MODEL:
      const createdModel = await addModel({
        token: accessToken,
        project: params.projectSlug!,
        body,
      });

      return redirect(
        `/projects/${params.projectSlug}/models/editor/${createdModel.physical_name}`
      );

    default:
      throw new Error("Invalid action");
  }
};

export default function Models() {
  const { url, sections } = useLoaderData<LoaderType>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.pathname && location.pathname.split("/").length === 4) {
      const splittedPathname = location.pathname.split("/");
      navigate(
        `/${splittedPathname[1]}/${splittedPathname[2]}/${splittedPathname[3]}/content`
      );
    }
  }, [location.pathname]);

  return (
    <div className="flex flex-row w-full h-full">
      <ModelsSidebar title="Models" sections={sections} type="models" />
      <Outlet />
      {searchParams.get("action") === Actions.ADD_SECTION && (
        <AddSectionDialog url={url} />
      )}
      {searchParams.get("action") === Actions.ADD_MODEL &&
        searchParams.get("section") !== undefined && (
          <AddModelDialog
            url={url}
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
