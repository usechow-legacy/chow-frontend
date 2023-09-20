// import { useSearchParams } from "@remix-run/react";
import Button from "~/components/core/button";
import Dialog from "~/components/core/dialog";
import Wysiwyg from "~/components/core/wysiwyg";
// import Actions from "~/constants/actions.constants";

type Props = { url: string };

export default function RichTextDialog({ url }: Props) {
  return (
    <Dialog url={url} title="Testo formattato">
      <div className="flex flex-col space-y-6">
        <Wysiwyg />
        <div className="flex flex-row justify-end space-x-4">
          <Button variant="secondary" type="button">
            Elimina
          </Button>

          <Button type="button" onClick={() => {}}>
            Seleziona
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
