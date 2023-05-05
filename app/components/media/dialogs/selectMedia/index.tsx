import Button from "~/components/core/button";
import Dialog from "~/components/core/dialog";
import Media from "./media";
import type { MediaType } from "~/interfaces/media.type";
import { useState } from "react";
import { useNavigate, useSearchParams } from "@remix-run/react";
import Actions from "~/constants/actions.constants";

type Props = {
  url: string;
  files: Array<MediaType>;
};

export default function SelectMediaDialog({ url, files }: Props) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [selectedFile, setSelectedFile] = useState<number>();

  return (
    <Dialog url={url} title="I tuoi files">
      <div className="space-y-6">
        <div className="grid grid-cols-3 gap-4 mt-4 h-96 overflow-y-scroll">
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
    </Dialog>
  );
}
