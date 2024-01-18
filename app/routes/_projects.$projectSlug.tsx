import type {
  ActionFunction,
  LoaderFunction,
  MetaFunction,
} from "@remix-run/node";
import { json, redirect } from "@remix-run/node";
import type { ProjectType } from "../interfaces/projects.type";
import { buildApiLink } from "~/constants";
import { getAccessTokenAndPayload } from "~/utils/session.server";
import { Outlet, useLoaderData, useSearchParams } from "@remix-run/react";
import { Sidebar } from "~/components/layout";
import type { UserType } from "~/interfaces/common";
import SelectMediaDialog from "~/components/media/dialogs/selectMedia";
import Actions from "~/constants/actions.constants";
import AddMediaDialog from "~/components/media/dialogs/media";
import { getProjectByPhysicalName } from "~/services/projects.service";
import { getAllMedia, uploadFile } from "~/services/media.service";
import type { MediaType } from "~/interfaces/media.type";
import { useEffect } from "react";
import useMediaState from "~/store/media.store";
import useProjectState from "~/store/project.store";
import SectionDialog from "~/components/models/editor/dialogs/section.dialog";
import { addSection, deleteSection } from "~/services/models.service";
import DeleteSectionDialog from "~/components/models/editor/dialogs/delete.section.dialog";
import {
  executeValidation,
  validateString,
} from "~/validations/core.validation";
import GenericError from "~/errors";
import Errors from "~/constants/errors.constants";

type LoaderData = {
  user: UserType;
  url: string;
  project: ProjectType;
  files: Array<MediaType>;
};

export const meta: MetaFunction<typeof loader> = ({ data }) => [
  {
    title: `${(data as LoaderData)?.project?.logicalName || "Project"} | Chow`,
  },
];

export const loader: LoaderFunction = async ({ request, params }) => {
  const { accessToken, payload } = await getAccessTokenAndPayload(request);
  const project = await getProjectByPhysicalName(
    accessToken,
    params.projectSlug!
  );

  // Fetch user data
  const userResponse = await fetch(buildApiLink(`/admins/${payload.sub}`), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
  const user = await userResponse.json();

  const files = await getAllMedia({
    token: accessToken,
    apiKey: project.apiKey!,
  });

  return json<LoaderData>({
    user,
    url: new URL(request.url).pathname,
    project,
    files,
  });
};

export const action: ActionFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const project = await getProjectByPhysicalName(
    accessToken,
    params.projectSlug!
  );

  const body = await request.formData();
  const action = body.get("action");

  switch (action) {
    case Actions.ADD_MEDIA: {
      const file = body.get("file");
      const name = body.get("name");
      const description = body.get("description");

      await uploadFile({
        apiKey: project.apiKey!,
        file: file as File,
        name: name as string,
        description: description as string,
      });

      return "";
    }

    case Actions.ADD_SECTION: {
      const sectionFor = body.get("section_for") as "models" | "pages";
      const logicalName = body.get("logical_name") as string;
      const physicalName = body.get("physical_name") as string;

      const fieldErrors = {
        logicalName: validateString(logicalName, {
          required: {
            value: true,
            message: "Inserisci un nome per la sezione.",
          },
          minLength: {
            value: 3,
            message: "Il nome della sezione deve essere di almeno 3 caratteri.",
          },
          maxLength: {
            value: 64,
            message:
              "Il nome della sezione deve essere di massimo 50 caratteri.",
          },
        }),
      };

      try {
        executeValidation(fieldErrors);

        await addSection({
          token: accessToken,
          project: params.projectSlug!,
          logicalName,
          physicalName,
          sectionFor: sectionFor.slice(0, -1),
        });
        return redirect(`/${params.projectSlug}/${sectionFor}`);
      } catch (error) {
        if (error instanceof GenericError) {
          return {
            success: false,
            error: error.name,
            data: {
              logicalName,
              physicalName,
              errors: error.data,
            },
          };
        }

        console.log({ error });
        return {
          success: false,
          error: Errors.SERVER_ERROR,
          data: {
            logicalName,
            physicalName,
          },
        };
      }
    }

    case Actions.DELETE_SECTION: {
      const sectionFor = body.get("section_for") as string;
      const id = Number.parseInt(body.get("id") as string);

      console.log({
        token: accessToken,
        project: params.projectSlug!,
        section: id,
        sectionFor,
      });

      const response = await deleteSection({
        token: accessToken,
        project: params.projectSlug!,
        section: id,
      });

      console.log(`/${params.projectSlug}/${sectionFor}`);

      if (response.success) {
        return redirect(`/${params.projectSlug}/${sectionFor}`);
      }

      return response;
    }

    default:
      throw new Error("Invalid action");
  }
};

export default function Project() {
  const [searchParams] = useSearchParams();
  const { url, project, files } = useLoaderData<LoaderData>();
  const addFilesToMediaState = useMediaState((state) => state.addFiles);
  const setActiveProject = useProjectState((state) => state.setActiveProject);

  useEffect(() => {
    if (setActiveProject) {
      setActiveProject(project);
    }
  }, [project, setActiveProject]);

  useEffect(() => {
    addFilesToMediaState(files as any);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [files]);

  return (
    <div className="flex flex-row w-full h-full">
      <Sidebar project={project} />
      <Outlet />

      {searchParams.get(Actions.SELECT_MEDIA) && (
        <SelectMediaDialog url={url} files={files as any} />
      )}

      {searchParams.get(Actions.ADD_MEDIA) && (
        <AddMediaDialog url={url} action={Actions.ADD_MEDIA} />
      )}

      {searchParams.get(Actions.ADD_SECTION) && (
        <SectionDialog
          url={url}
          action={Actions.ADD_SECTION}
          type={searchParams.get(Actions.ADD_SECTION) as "models" | "pages"}
        />
      )}

      {searchParams.get(Actions.DELETE_SECTION) && (
        <DeleteSectionDialog
          url={url}
          type={searchParams.get(Actions.DELETE_SECTION) as "models" | "pages"}
          id={Number.parseInt(searchParams.get("id")!)}
        />
      )}
    </div>
  );
}
