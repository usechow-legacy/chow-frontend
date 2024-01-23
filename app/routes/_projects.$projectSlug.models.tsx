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
import ModelPageDialog from "~/components/projects/dialogs/model-page.dialog";
import ModelsSidebar from "~/components/models/sidebar";
import { buildApiLink } from "~/constants";
import Actions from "~/constants/actions.constants";
import type { SectionType } from "~/interfaces/models/section.type";
import { addModel, deleteModel, editModel } from "~/services/models.service";
import { getAccessTokenAndPayload } from "~/utils/session.server";
import type { ModelType } from "~/interfaces/models/model.type";

type LoaderType = {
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
    sections,
  });
};

export const action: ActionFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const body = await request.formData();
  const action = body.get("action");

  switch (action) {
    case Actions.ADD_MODEL: {
      const response = await addModel({
        token: accessToken,
        project: params.projectSlug!,
        body,
      });

      if (response.success) {
        return redirect(
          `/${params.projectSlug}/models/editor/${
            (response.data as ModelType)?.physical_name
          }`
        );
      }

      return response;
    }

    case Actions.EDIT_MODEL: {
      const response = await editModel({
        token: accessToken,
        project: params.projectSlug!,
        body,
      });

      if (response.success) {
        return redirect(
          `/${params.projectSlug}/models/editor/${
            (response.data as ModelType)?.physical_name
          }`
        );
      }

      return response;
    }

    case Actions.DELETE_MODEL: {
      const model = body.get("model") as string;
      console.log({ model });

      const response = await deleteModel({
        token: accessToken,
        project: params.projectSlug!,
        model,
      });

      if (response.success) {
        return redirect(`/${params.projectSlug}/models/editor`);
      }

      return response;
    }

    default:
      throw new Error(`${action} is not a valid action`);
  }
};

export default function Models() {
  const { sections } = useLoaderData<LoaderType>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.pathname && location.pathname.split("/").length === 3) {
      const splittedPathname = location.pathname.split("/");
      navigate(`/${splittedPathname[1]}/${splittedPathname[2]}/content`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  return (
    <div className="flex flex-row w-full h-full">
      <ModelsSidebar
        title="Models"
        sections={sections}
        type="models"
        isContent={location.pathname.split("/")[3] === "content"}
      />
      <Outlet />

      {searchParams.get(Actions.ADD_MODEL) &&
        searchParams.get(Actions.ADD_MODEL) !== undefined && (
          <ModelPageDialog
            action={Actions.ADD_MODEL}
            section={{
              id: sections.find(
                (section) =>
                  section.id === parseInt(searchParams.get(Actions.ADD_MODEL)!)
              )!.id,
              label: sections.find(
                (section) =>
                  section.id === parseInt(searchParams.get(Actions.ADD_MODEL)!)
              )!.logical_name,
            }}
          />
        )}

      {searchParams.get(Actions.EDIT_MODEL) &&
        searchParams.get(Actions.EDIT_MODEL) !== undefined && (
          <ModelPageDialog
            action={Actions.EDIT_MODEL}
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
            modelId={parseInt(searchParams.get(Actions.EDIT_MODEL)!)}
          />
        )}
    </div>
  );
}
