import { Separator } from "@/components/ui/separator";
import { Media } from "@/lib/entities/media.entity";
import { cn } from "@/lib/utils";
import { DotsVerticalIcon } from "@radix-ui/react-icons";
import dayjs from "dayjs";
import { filesize } from "filesize";
import Image from "next/image";

// TODO: Add Dialog on click to view media info
export default function MediaCard({ media, className = "" }: { media: Media; className?: string }) {
  return (
    <div className="flex flex-col space-y-2">
      <div
        className={cn(
          "border border-transparent relative w-full rounded-lg bg-gray-50 aspect-video transition-colors",
          className,
        )}
      >
        <Image src={media.url} alt={media.description} fill className="object-contain p-6" />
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
