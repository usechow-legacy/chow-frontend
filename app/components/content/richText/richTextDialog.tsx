import { useEffect, useState } from "react";
import Button from "~/components/core/button";
import Dialog from "~/components/core/dialog";
import Wysiwyg from "~/components/core/wysiwyg";
import useContentStore from "~/store/content.store";

export default function RichTextDialog() {
  const { richTextEditorDialogState } = useContentStore((state) => state);

  const [value, setValue] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (richTextEditorDialogState.text[richTextEditorDialogState.fieldPhysicalName!]) {
      setValue(JSON.stringify(richTextEditorDialogState.text[richTextEditorDialogState.fieldPhysicalName!]));
    }
  }, [richTextEditorDialogState.text]);

  return (
    <Dialog title="Testo formattato" dialogState={richTextEditorDialogState}>
      <div className="flex flex-col space-y-6">
        <Wysiwyg value={value} setValue={setValue} />
        <div className="flex flex-row justify-end space-x-4">
          <Button variant="secondary" type="button" onClick={() => richTextEditorDialogState.setIsOpen(false)}>
            Annulla
          </Button>

          <Button
            type="button"
            onClick={() => {
              richTextEditorDialogState.setText(richTextEditorDialogState.fieldPhysicalName!, value || "");
              richTextEditorDialogState.setIsOpenAndFieldPhysicalName(false, "");
            }}
          >
            Salva
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
