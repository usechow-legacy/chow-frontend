import { Media } from "@/lib/entities/media.entity";
import dayjs from "dayjs";
import { filesize } from "filesize";

export default function MediaCard({ media }: {media: Media}) {
    return (
      <div
        className="relative flex flex-col transition-colors duration-200 border rounded-lg cursor-pointer group border-muted h-min overflow-clip hover:bg-gray-94"
        /*onClick={() => {
          editMediaDialogState.setIsOpenAndMedia(true, media);
        }}*/
      >
        <div className="flex flex-row items-center justify-center w-full bg-muted/50">
          <img src={media.url} alt={media.description} className="object-contain w-full aspect-video" />
        </div>
  
        <div className="flex flex-col p-4">
          <p>{media.name}</p>
  
          <div className="flex flex-row items-center justify-between">
            <p className="text-muted-foreground">{dayjs(media.createdAt).format("DD MMM YYYY")}</p>
            <p className="text-muted-foreground">{filesize(parseInt(media.size))}</p>
          </div>
        </div>
      </div>
    );
  }