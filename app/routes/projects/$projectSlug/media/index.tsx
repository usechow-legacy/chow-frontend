import type { LoaderFunction } from "@remix-run/node";
import { json } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { MediaType } from "~/interfaces/media.type";
import { getAllMedia } from "~/services/media.service";
import { getProjectByPhysicalName } from "~/services/projects.service";
import { getAccessTokenAndPayload } from "~/utils/session.server";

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
  const { media } = useLoaderData<LoaderType>();

  return (
    <div className="flex flex-row w-full p-8">
      <div className="grid grid-cols-4 gap-4">
        {media.map((m) => (
          <div key={m.id} className="">
            <div className="flex flex-row items-center justify-center w-full h-64 bg-gray-94">
              <img
                src={m.url}
                alt={m.description}
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
