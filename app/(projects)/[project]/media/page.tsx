import { getMedia } from "@/actions/media.actions";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { CaretSortIcon, MixerHorizontalIcon, PlusIcon } from "@radix-ui/react-icons";
import MediaCard from "./components/media-card";
import MediaDialog from "./components/media-dialog";

export default async function Page({ params }: { params: { project: string } }) {
  const media = await getMedia(params.project);
  return (
    <div className="flex flex-col w-full h-full">
      <div className="flex flex-row items-center justify-between p-4 border-b border-b-gray-200">
        <div className="flex flex-row items-baseline space-x-1.5">
          <h2 className="font-medium cursor-pointer select-none">Your Files</h2>
        </div>

        <div className="flex flex-row h-full">
          <div className="flex flex-row space-x-2 text-gray-700">
            <Button size="sm" variant="ghost" className="flex flex-row space-x-1.5 font-normal">
              <CaretSortIcon className="size-3.5" /> <span>Sort</span>
            </Button>

            <Button size="sm" variant="ghost" className="flex flex-row space-x-1.5 font-normal">
              <MixerHorizontalIcon className="size-3.5" /> <span>Filters</span>
            </Button>
          </div>

          <div className="py-1.5 pl-3 pr-6">
            <Separator orientation="vertical" />
          </div>

          <div className="flex flex-row space-x-2">
            <MediaDialog>
              <Button size="sm" className="flex flex-row space-x-1.5">
                <PlusIcon className="size-3.5" />
                <span>Upload media</span>
              </Button>
            </MediaDialog>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-4 p-4">
        {media.data?.map((current) => (
          <MediaDialog key={current.id} media={current}>
            <MediaCard media={current} />
          </MediaDialog>
        ))}
      </div>
    </div>
  );
}
