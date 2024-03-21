import dayjs from "dayjs";
import { filesize } from "filesize";
import type { MediaType } from "~/interfaces/media.type";
import useMediaStore from "~/store/media.store";
import { Muted, Paragraph } from "../typography";

type Props = {
  media: MediaType;
};

export default function MediaCard({ media }: Props) {
  const { editMediaDialogState } = useMediaStore((state) => state);

  return (
    <div
      className="relative flex flex-col transition-colors duration-200 border rounded-lg cursor-pointer group border-muted h-min overflow-clip hover:bg-gray-94"
      onClick={() => {
        editMediaDialogState.setIsOpenAndMedia(true, media);
      }}
    >
      <div className="flex flex-row items-center justify-center w-full bg-muted/50">
        <img src={media.url} alt={media.description} className="object-contain w-full aspect-video" />
      </div>

      <div className="flex flex-col p-4">
        <Paragraph>{media.name}</Paragraph>

        <div className="flex flex-row items-center justify-between">
          <Muted>{dayjs(media.created_at).format("DD MMM YYYY")}</Muted>
          <Muted>{filesize(parseInt(media.size))}</Muted>
        </div>
      </div>
    </div>
  );
}
