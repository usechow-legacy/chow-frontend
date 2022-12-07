import type { ActionFunction, LoaderFunction } from "@remix-run/node";
import { Link, Outlet, useLoaderData, useSearchParams } from "@remix-run/react";
import EditorChip from "~/components/models/editor/chip/chip";
import AddModelDialog from "~/components/models/editor/dialogs/addModel";
import AddSectionModal from "~/components/models/editor/dialogs/addSection";
import EditorSection from "~/components/models/editor/section/section";
import { buildApiLink, routes } from "~/constants";
import { getAccessTokenAndPayload } from "~/utils/session.server";

export const loader: LoaderFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);

  const modelsResponse = await fetch(
    buildApiLink(`/models/${params.projectId}`),
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  const models = await modelsResponse.json();

  // if (!isEmpty(models)) {
  //   throw redirect(`/models/${models[0].physical_name}`);
  // }

  // return models;
  return {
    url: new URL(request.url).pathname,
    sections: [
      {
        id: 1,
        label: "Congresso",
        models: [
          { id: 1, label: "Partecipanti", active: true },
          { id: 2, label: "Edizioni", active: false },
        ],
      },
      {
        id: 2,
        label: "Blog",
        models: [
          { id: 1, label: "Articoli", active: false },
          { id: 2, label: "Categorie", active: false },
        ],
      },
    ],
  };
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
  const [searchParams] = useSearchParams();

  const { url, sections } = useLoaderData<{
    url: string;
    sections: Array<{
      id: number;
      label: string;
      models: Array<{
        id: number;
        label: string;
        active: boolean;
      }>;
    }>;
  }>();

  return (
    <div className="flex flex-row w-full h-full">
      <div className="h-full px-4 border-r pt-7 border-r-gray-94">
        <h3 className="font-semibold leading-none text-black">Editor</h3>
        <div className="h-3" />
        <EditorChip />
        <div className="h-6" />
        <div className="flex flex-col w-full">
          {sections.map(({ id, label, models }) => (
            <>
              <EditorSection
                key={id}
                section={id}
                label={label}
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
              )!.label,
            }}
          />
        )}
    </div>
  );
}
