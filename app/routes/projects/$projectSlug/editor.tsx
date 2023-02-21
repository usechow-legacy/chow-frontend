import type { ActionFunction, LoaderFunction } from "@remix-run/node";
import { json } from "@remix-run/node";
import { Outlet, useLoaderData, useSearchParams } from "@remix-run/react";
import AddFieldDialog from "~/components/models/editor/dialogs/addField/addField";
import SelectFieldType from "~/components/models/editor/dialogs/addField/selectFieldType";
import AddModelDialog from "~/components/models/editor/dialogs/addModel";
import AddSectionModal from "~/components/models/editor/dialogs/addSection";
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

export const action: ActionFunction = async ({ request }) => {
  await getAccessTokenAndPayload(request);
  const body = await request.formData();
  const action = body.get("action");

  switch (action) {
    case "add_model":
      break;

    case "add_field":
      const modelId = Number.parseInt(body.get("model_id") as string);
      const fieldType = Number.parseInt(body.get("field_type") as string);
      const logicalName = body.get("logical_name");
      const physicalName = body.get("physical_name");
      const description = body.get("description");

      console.log({
        modelId,
        fieldType,
        logicalName,
        physicalName,
        description,
      });
      break;

    default:
      throw new Error("Invalid action");
  }

  return {};
};

export default function Models() {
  const { url, sections } = useLoaderData<LoaderType>();
  const [searchParams] = useSearchParams();

  return (
    <div className="flex flex-row w-full h-full">
      <ModelsSidebar title="Editor" sections={sections} />
      <Outlet />
      {searchParams.get("action") === "add_section" && (
        <AddSectionModal url={url} />
      )}
      {searchParams.get("action") === "add_model" &&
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

      {searchParams.get("action") === "select_field_type" && (
        <SelectFieldType url={url} />
      )}

      {searchParams.get("action") === "add_field" && (
        <AddFieldDialog url={url} />
      )}
    </div>
  );
}
