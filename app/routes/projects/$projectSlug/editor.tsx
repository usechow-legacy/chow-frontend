import type { ActionFunction, LoaderFunction } from "@remix-run/node";
import { json } from "@remix-run/node";
import { Link, Outlet, useLoaderData, useSearchParams } from "@remix-run/react";
import EditorChip from "~/components/models/editor/chip/chip";
import AddModelDialog from "~/components/models/editor/dialogs/addModel";
import AddSectionModal from "~/components/models/editor/dialogs/addSection";
import EditorSection from "~/components/models/editor/section/section";
import { buildApiLink, routes } from "~/constants";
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

  console.log({ sections });

  // if (!isEmpty(models)) {
  //   throw redirect(`/models/${models[0].physical_name}`);
  // }

  return json<LoaderType>({
    url: new URL(request.url).pathname,
    sections,
  });
};

export const action: ActionFunction = async ({ request }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const body = await request.formData();
  const action = body.get("action");

  switch (action) {
    case "add_model":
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
      <div className="h-full px-4 border-r pt-7 border-r-gray-94">
        <h3 className="font-semibold leading-none text-black">Editor</h3>
        <div className="h-3" />
        <EditorChip />
        <div className="h-6" />
        <div className="flex flex-col w-full">
          {sections.map(({ id, logical_name, models }) => (
            <>
              <EditorSection
                key={id}
                section={id}
                label={logical_name}
                models={models}
              />
              <div className="w-full h-px my-6 bg-gray-94" />
            </>
          ))}
          <Link
            to={routes.editor.sections.buildAddSectionUri()}
            className="py-1 text-center transition-colors bg-white border rounded border-gray-94 hover:bg-gray-94 hover:bg-opacity-50"
          >
            Crea sezione
          </Link>
        </div>
      </div>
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
    </div>
  );
}
