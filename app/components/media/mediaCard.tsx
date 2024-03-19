import dayjs from "dayjs";
import { filesize } from "filesize";
import type { MediaType } from "~/interfaces/media.type";
import useMediaStore from "~/store/media.store";

type Props = {
  media: MediaType;
};

export default function MediaCard({ media }: Props) {
  const { editMediaDialogState } = useMediaStore((state) => state);

  return (
    <div
      className="relative flex flex-col transition-colors duration-200 border rounded-lg cursor-pointer group border-gray-94 h-min overflow-clip hover:bg-gray-94"
      onClick={() => {
        editMediaDialogState.setIsOpenAndMedia(true, media);
      }}
    >
      <div className="flex flex-row items-center justify-center w-full bg-muted">
        <img src={media.url} alt={media.description} className="object-contain w-full aspect-video" />
      </div>

      <div className="flex flex-col p-4 space-y-1">
        <h3 className="font-medium">{media.name}</h3>

        <div className="flex flex-row items-center justify-between">
          <p className="text-sm text-black text-opacity-70">{dayjs(media.created_at).format("DD MMM YYYY")}</p>

          <p className="text-sm">{filesize(parseInt(media.size))}</p>
        </div>
      </div>
    </div>
  );
}
