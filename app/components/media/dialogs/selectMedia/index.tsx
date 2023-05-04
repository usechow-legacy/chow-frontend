import { useFetcher } from "@remix-run/react";
import Button from "~/components/core/button";
import Dialog from "~/components/core/dialog";
import type { ServiceResponse } from "~/interfaces/core.type";
import Media from "./media";

type Props = {
  url: string;
};

export default function SelectMediaDialog({ url }: Props) {
  const fetcher = useFetcher<ServiceResponse<{ [key: string]: string }>>();

  return (
    <Dialog url={url} title="I tuoi files">
      <fetcher.Form method="POST" className="space-y-6">
        <div className="grid grid-cols-3 gap-4 mt-4">
          <Media id={0} name="Cover articolo 1" createdAt="04/04/2022" />
          <Media id={1} name="Cover articolo 2" createdAt="04/04/2022" />
          <Media id={2} name="Cover articolo 3" createdAt="04/04/2022" />
          <Media id={3} name="Cover articolo 4" createdAt="04/04/2022" />
          <Media id={4} name="Cover articolo 5" createdAt="04/04/2022" />
          <Media id={5} name="Cover articolo 6" createdAt="04/04/2022" />
        </div>

        <div className="flex flex-row justify-end space-x-4">
          <Button variant="secondary" type="button">
            Elimina
          </Button>

          <Button type="submit">Seleziona</Button>
        </div>
      </fetcher.Form>
    </Dialog>
  );
}
