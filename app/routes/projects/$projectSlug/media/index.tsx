import type { LoaderFunction } from "@remix-run/node";
import type { MediaType } from "~/interfaces/media.type";
import { json } from "@remix-run/node";
import { useLoaderData, useNavigate } from "@remix-run/react";
import { getAllMedia } from "~/services/media.service";
import { getProjectByPhysicalName } from "~/services/projects.service";
import { getAccessTokenAndPayload } from "~/utils/session.server";
import Button from "~/components/core/button";
import MediaCard from "~/components/media/mediaCard";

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

export default function Media() {
  const { media } = useLoaderData();
  const navigate = useNavigate();

  const handleClick = () => {
    const url = new URL(window.location.href);
    navigate(`${url.pathname.includes("?") ? "&" : "?"}add_media=true`);
  };

  return (
    <div className="flex flex-col w-full h-full">
      <div className="flex flex-row items-center justify-between px-8 py-6">
        <h3 className="font-semibold leading-none text-black">I tuoi files</h3>
        <Button onClick={handleClick}>
          <span className="text-sm">Carica un file</span>
        </Button>
      </div>
      <div className="flex flex-row w-full px-8 pb-8 h-full">
        {media.length === 0 ? (
          <div className="flex w-full h-full items-center justify-center">
            Non è stato caricato nessun file.
          </div>
        ) : (
          <div className="grid w-full grid-cols-4 gap-4">
            {media.map((m: MediaType) => (
              <MediaCard key={m.id} media={m} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
