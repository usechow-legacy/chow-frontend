import type { ActionFunction, LoaderFunction } from "@remix-run/node";
import type { MediaType } from "~/interfaces/media.type";
import { json } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import {
  deleteMedia,
  getAllMedia,
  updateMedia,
  uploadFile,
} from "~/services/media.service";
import { getProjectByPhysicalName } from "~/services/projects.service";
import { getAccessTokenAndPayload } from "~/utils/session.server";
import Button from "~/components/core/button";
import MediaCard from "~/components/media/mediaCard";
import useMediaStore from "~/store/media.store";
import AddMediaDialog from "~/components/media/dialogs/add.media";
import Actions from "~/constants/actions.constants";
import { HiTrash } from "react-icons/hi2";
import EditMediaDialog from "~/components/media/dialogs/edit.media";

type LoaderType = {
  media: Array<MediaType>;
};

export const loader: LoaderFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const project = await getProjectByPhysicalName(
    accessToken,
    params.projectSlug!
  );
  const result = await getAllMedia({
    token: accessToken,
    apiKey: project.apiKey!,
  });

  return json<LoaderType>({
    media: result,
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

      return uploadFile({
        apiKey: project.apiKey!,
        file: file as File,
        name: name as string,
        description: name as string,
      });
    }
    case Actions.EDIT_MEDIA: {
      return updateMedia({
        apiKey: project.apiKey!,
        id: body.get("id") as string,
        body,
      });
    }

    case Actions.DELETE_MEDIA: {
      return deleteMedia({
        apiKey: project.apiKey!,
        id: body.get("id") as string,
      });
    }

    default:
      throw new Error("Invalid action " + action + " provided.");
  }
};

export default function Media() {
  const { media } = useLoaderData();

  const { mediaDialogState } = useMediaStore((state) => state);

  return (
    <div className="flex flex-col w-full h-full">
      <div className="flex flex-row items-center justify-between px-8 py-6">
        <h3 className="font-semibold leading-none text-black">I tuoi files</h3>

        <div className="flex flex-row space-x-4 justify-center items-center">
          <div className="p-2 hover:bg-gray-94 rounded-lg transition-colors duration-200 cursor-pointer">
            <HiTrash size={22} />
          </div>

          <Button onClick={() => mediaDialogState.setIsOpen(true)}>
            <span className="text-sm">Carica un file</span>
          </Button>
        </div>
      </div>
      <div className="flex flex-row w-full px-8 pb-8 h-full">
        {(media as any).length === 0 ? (
          <div className="flex w-full h-full items-center justify-center">
            Non è stato caricato nessun file.
          </div>
        ) : (
          <div className="grid w-full grid-cols-4 gap-4">
            {(media as any).map((m: MediaType) => (
              <MediaCard key={m.id} media={m} />
            ))}
          </div>
        )}
      </div>

      <AddMediaDialog action={Actions.ADD_MEDIA} />
      <EditMediaDialog />
    </div>
  );
}
