import { useState } from "react";
import Button from "~/components/core/button";
import Media from "./media";
import type { MediaType } from "~/interfaces/media.type";
import { HiPlus, HiXMark } from "react-icons/hi2";
import Dialog from "~/components/core/dialog";
import useMediaStore from "~/store/media.store";

type Props = {
  files: Array<MediaType>;
};

export default function SelectMediaDialog({ files }: Props) {
  const [selectedFile, setSelectedFile] = useState<number>();
  const { selectMediaDialogState } = useMediaStore((state) => state);

  return (
    <Dialog title="I tuoi files" dialogState={selectMediaDialogState}>
      <div className="flex flex-col space-y-6 w-528">
        <div className="flex flex-row space-x-4">
          <button
            type="button"
            className="flex flex-row items-center space-x-2 transition-colors duration-150 outline-none text-gray-40 hover:text-black"
            onClick={() => {
              console.log("add media");
            }}
          >
            <HiPlus />
            <p className="text-xs">Aggiungi un media</p>
          </button>
          <HiXMark
            className="cursor-pointer stroke-1"
            onClick={() => selectMediaDialogState.setIsOpen(false)}
          />
        </div>
      </div>

      {files.length === 0 ? (
        <div className="flex items-center justify-center w-full h-96">
          Non è stato caricato nessun file.
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 mt-4 overflow-y-auto h-96">
          {files.map((file) => (
            <Media
              key={file.id}
              id={file.id}
              name={file.name}
              createdAt={file.created_at}
              url={file.url}
              selected={selectedFile}
              setSelected={setSelectedFile}
            />
          ))}
        </div>
      )}

      <div className="flex flex-row justify-end space-x-4">
        <Button variant="secondary" type="button">
          Elimina
        </Button>

        <Button
          type="button"
          onClick={() => {
            selectMediaDialogState.setMedias(
              selectedFile
                ? [files.find((file) => file.id === selectedFile) as any]
                : []
            );
            selectMediaDialogState.setIsOpen(false);
          }}
        >
          Seleziona
        </Button>
      </div>
    </Dialog>
  );
}
