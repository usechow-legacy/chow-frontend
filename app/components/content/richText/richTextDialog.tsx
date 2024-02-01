// import { useSearchParams } from "@remix-run/react";
import { useSearchParams } from "@remix-run/react";
import { useState } from "react";
import Button from "~/components/core/button";
import Dialog from "~/components/core/dialog";
import Wysiwyg from "~/components/core/wysiwyg";
import Actions from "~/constants/actions.constants";
import useContentStore from "~/store/content.store";
import useWysiwygState from "~/store/wyiwyg.store";

export default function RichTextDialog() {
  const [searchParams] = useSearchParams();

  const { richTextEditorDialogState } = useContentStore((state) => state);

  const [value, setValue] = useState<string | undefined>(undefined);
  const text = useWysiwygState((state) => state.text);
  const setText = useWysiwygState((state) => state.setText);

  return (
    <Dialog title="Testo formattato" dialogState={richTextEditorDialogState}>
      <div className="flex flex-col space-y-6">
        <Wysiwyg
          value={
            text[searchParams.get("id")!]?.[
              searchParams.get(Actions.OPEN_RICH_TEXT_EDITOR)!
            ]
          }
          setValue={setValue}
        />
        <div className="flex flex-row justify-end space-x-4">
          <Button
            variant="secondary"
            type="button"
            onClick={() => richTextEditorDialogState.setIsOpen(false)}
          >
            Annulla
          </Button>

          <Button
            type="button"
            onClick={() => {
              // setText(
              //   searchParams.get("id")!,
              //   searchParams.get(Actions.OPEN_RICH_TEXT_EDITOR)!,
              //   value
              // );
              // navigate(-1);

              richTextEditorDialogState.setIsOpen(false);
            }}
          >
            Salva
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
