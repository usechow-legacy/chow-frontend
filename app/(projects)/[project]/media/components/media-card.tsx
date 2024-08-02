import { Separator } from "@/components/ui/separator";
import { Media } from "@/lib/entities/media.entity";
import { DotsVerticalIcon } from "@radix-ui/react-icons";
import dayjs from "dayjs";
import { filesize } from "filesize";

// TODO: Add Dialog on click to view media info
export default function MediaCard({ media }: { media: Media }) {
  return (
    <div className="flex flex-col space-y-2">
      <div className="w-full bg-gray-100 rounded-lg aspect-video">
        <img src={media.url} alt={media.description} className="object-contain w-full p-6 aspect-video" />
      </div>

      <div className="flex flex-col space-y-0.5">
        <div className="flex flex-row items-center justify-between w-full">
          <h2>{media.name}</h2>

          <DotsVerticalIcon className="size-3" />
        </div>

        <div className="flex flex-row space-x-2 text-sm text-gray-500">
          <p>{filesize(media.size)}</p>

          <div className="py-1.5">
            <Separator orientation="vertical" />
          </div>

          <p>{dayjs(media.createdAt).format("ddd DD, MMMM YYYY")}</p>
        </div>
      </div>
    </div>
  );
}
