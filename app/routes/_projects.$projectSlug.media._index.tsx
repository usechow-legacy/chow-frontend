import type { ActionFunction, LoaderFunction } from "@remix-run/node";
import type { MediaType } from "~/interfaces/media.type";
import { json } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { deleteMedia, getAllMedia, updateMedia, uploadFile } from "~/services/media.service";
import { getProjectByPhysicalName } from "~/services/projects.service";
import { getAccessTokenAndPayload } from "~/utils/session.server";
import MediaCard from "~/components/media/mediaCard";
import useMediaStore from "~/store/media.store";
import AddMediaDialog from "~/components/media/dialogs/add.media";
import Actions from "~/constants/actions.constants";
import EditMediaDialog from "~/components/media/dialogs/edit.media";
import { Button } from "~/components/ui/button";

type LoaderType = {
  media: Array<MediaType>;
};

export const loader: LoaderFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const project = await getProjectByPhysicalName(accessToken, params.projectSlug!);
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
  const project = await getProjectByPhysicalName(accessToken, params.projectSlug!);

  const body = await request.formData();
  const action = body.get("action");

  switch (action) {
    case Actions.ADD_MEDIA: {
      const file = body.get("file") as File;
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
  const { media } = useLoaderData<LoaderType>();

  const { mediaDialogState } = useMediaStore((state) => state);

  return (
    <div className="flex flex-col w-full h-full">
      <div className="flex flex-row items-center justify-between px-8 py-6">
        <h3 className="font-semibold leading-none text-black">I tuoi files</h3>

        <div className="flex flex-row items-center justify-center space-x-4">
          <Button onClick={() => mediaDialogState.setIsOpen(true)}>Carica un file</Button>
        </div>
      </div>
      <div className="flex flex-row w-full h-full px-8 pb-8">
        {media.length === 0 ? (
          <div className="flex items-center justify-center w-full h-full">Non è stato caricato nessun file.</div>
        ) : (
          <div className="grid w-full grid-cols-4 gap-4">
            {media.map((m) => (
              <MediaCard key={m.id} media={m as unknown as MediaType} />
            ))}
          </div>
        )}
      </div>

      <AddMediaDialog action={Actions.ADD_MEDIA} />
      <EditMediaDialog />
    </div>
  );
}
