import { getMedia } from "@/actions/media.actions";
import MediaCard from "./components/mediacard";
import { Button } from "@/components/ui/button";
import { Media } from "@/lib/entities/media.entity";
import AddMedia from "./components/add-media";
import EditMedia from "./components/edit-media";

export default async function Page({
  params,
}: {
  params: { project: string };
}) {
  const media = await getMedia(params.project);
  return (
    <div className="flex flex-col w-full h-full">
      <div className="flex flex-row items-center justify-between px-8 py-6">
        <h3 className="font-semibold leading-none text-black">Your files</h3>

        <div className="flex flex-row items-center justify-center space-x-4">
          <AddMedia params={params} />
        </div>
      </div>
      <div className="flex flex-row w-full h-full px-8 pb-8">
        {media.data?.length === 0 ? (
          <div className="flex items-center justify-center w-full h-full">
            You haven&apos;t uploaded any files.
          </div>
        ) : (
          <div className="grid w-full grid-cols-4 gap-4">
            {media.data?.map((m) => (
              <EditMedia key={m.id} media={m}>
                <MediaCard media={m as unknown as Media} />
              </EditMedia>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
