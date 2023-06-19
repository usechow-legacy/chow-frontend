import dayjs from "dayjs";
import type { MediaType } from "~/interfaces/media.type";

type Props = {
  media: MediaType;
};

export default function MediaCard({ media }: Props) {
  return (
    <div className="flex flex-col space-y-2">
      <div className="flex flex-row items-center justify-center w-full bg-gray-94">
        <img
          src={media.url}
          alt={media.description}
          className="object-contain w-full h-full rounded-lg aspect-video"
        />
      </div>

      <div>
        <h3 className="font-medium">{media.name}</h3>
        <p className="text-sm text-black text-opacity-60">
          {dayjs(media.created_at).format("DD MMM YYYY")}
        </p>
      </div>
    </div>
  );
}
