import dayjs from "dayjs";
import { filesize } from "filesize";
import { useEffect } from "react";
import { HiCheck } from "react-icons/hi2";
import type { MediaType } from "~/interfaces/media.type";
import useMediaStore from "~/store/media.store";

type Props = {
  media: MediaType;
};

export default function MediaCard({ media }: Props) {
  const { selectedFiles, setSelectedFiles, editMediaDialogState } =
    useMediaStore((state) => state);

  useEffect(() => {
    if (selectedFiles[media.id] === undefined) {
      setSelectedFiles(media.id, false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className="group flex flex-col relative border border-gray-94 h-min rounded-lg overflow-clip cursor-pointer hover:bg-gray-94 transition-colors duration-200"
      onClick={() => {
        editMediaDialogState.setIsOpenAndMedia(true, media);
      }}
    >
      <div className="flex flex-row items-center justify-center w-full bg-gray-94">
        <img
          src={media.url}
          alt={media.description}
          className="object-contain w-full aspect-video"
        />
      </div>

      <div className="flex flex-col space-y-1 p-4">
        <h3 className="font-medium">{media.name}</h3>

        <div className="flex flex-row justify-between items-center">
          <p className="text-sm text-black text-opacity-70">
            {dayjs(media.created_at).format("DD MMM YYYY")}
          </p>

          <p className="text-sm">{filesize(1584341)}</p>
        </div>
      </div>

      <div
        className={`absolute top-2 left-2 ${
          selectedFiles[media.id] ? "flex" : "hidden group-hover:flex"
        }`}
      >
        <div
          className={`flex flex-row items-center justify-center h-5 w-5 border border-black rounded-md transition-all duration-200 ${
            selectedFiles[media.id] ? "bg-black" : "bg-white"
          }`}
          onClick={(event) => {
            event.stopPropagation();

            setSelectedFiles(
              media.id,
              selectedFiles[media.id] === undefined
                ? false
                : !selectedFiles[media.id]
            );
          }}
        >
          {selectedFiles[media.id] && (
            <HiCheck className="text-white stroke-1" size={12} />
          )}
        </div>
      </div>
    </div>
  );
}
