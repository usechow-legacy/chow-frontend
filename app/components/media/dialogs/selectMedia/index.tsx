import { useFetcher } from "@remix-run/react";
import Button from "~/components/core/button";
import Dialog from "~/components/core/dialog";
import type { ServiceResponse } from "~/interfaces/core.type";
import Media from "./media";
import type { MediaType } from "~/interfaces/media.type";
import { useState } from "react";

type Props = {
  url: string;
  files: Array<MediaType>;
};

export default function SelectMediaDialog({ url, files }: Props) {
  const fetcher = useFetcher<ServiceResponse<{ [key: string]: string }>>();
  const [selectedFile, setSelectedFile] = useState<number>();

  return (
    <Dialog url={url} title="I tuoi files">
      <fetcher.Form method="POST" className="space-y-6">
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
          <Button variant="secondary" type="button" disabled>
            Elimina
          </Button>

          <Button type="submit">Seleziona</Button>
        </div>
      </fetcher.Form>
    </Dialog>
  );
}
