import { useState } from "react";
import { useNavigate, useSearchParams } from "@remix-run/react";
import { Dialog as HeadlessDialog } from "@headlessui/react";
import Button from "~/components/core/button";
import Media from "./media";
import type { MediaType } from "~/interfaces/media.type";
import Actions from "~/constants/actions.constants";
import EmptyDialog from "~/components/core/empty.dialog";
import { HiPlus, HiXMark } from "react-icons/hi2";

type Props = {
  url: string;
  files: Array<MediaType>;
};

export default function SelectMediaDialog({ url, files }: Props) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [selectedFile, setSelectedFile] = useState<number>();

  function closeModal() {
    navigate(-1);
  }

  return (
    <EmptyDialog>
      <div className="flex flex-col space-y-6 w-528">
        <div className="flex flex-row items-center justify-between">
          <HeadlessDialog.Title
            as="h3"
            className="text-lg font-medium leading-6 text-gray-900"
          >
            I tuoi files
          </HeadlessDialog.Title>

          <div className="flex flex-row space-x-4">
            <button
              type="button"
              className="flex flex-row items-center space-x-2 transition-colors duration-150 outline-none text-gray-40 hover:text-black"
              onClick={() => {
                searchParams.append(
                  "return_to",
                  searchParams.get(Actions.SELECT_MEDIA)!
                );
                searchParams.delete(Actions.SELECT_MEDIA);
                searchParams.append(Actions.ADD_MEDIA, "edit");
                navigate(`?${searchParams.toString()}`);
              }}
            >
              <HiPlus />
              <p className="text-xs">Aggiungi un media</p>
            </button>
            <HiXMark
              className="cursor-pointer stroke-1"
              onClick={() => closeModal()}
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
              searchParams.append(
                searchParams.get(Actions.SELECT_MEDIA)!,
                selectedFile?.toString() || ""
              );
              searchParams.delete(Actions.SELECT_MEDIA);
              navigate(`?${searchParams.toString()}`);
            }}
          >
            Seleziona
          </Button>
        </div>
      </div>
    </EmptyDialog>
  );
}
