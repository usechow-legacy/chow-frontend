import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "~/components/ui/dialog";
import Actions from "~/constants/actions.constants";
import { getAllFieldTypes } from "~/data/fields.data";
import useEditorState from "~/store/editor.store";
import FieldType from "./dialogs/field/fieldType";
import { Button } from "~/components/ui/button";

export default function FieldTypeDialog() {
  const { ...editorState } = useEditorState((state) => state);

  return (
    <Dialog
      open={editorState.selectFieldType.isOpen}
      onOpenChange={() => {
        editorState.selectFieldType.setIsOpen(false);
        editorState.selectFieldType.setSelected(0);
      }}
    >
      <DialogContent className="w-full">
        <DialogHeader>
          <DialogTitle>Tipo del campo</DialogTitle>
          <DialogDescription>Seleziona il tipo di dato del campo da aggiungere</DialogDescription>
        </DialogHeader>

        <input type="hidden" name="action" value={Actions.SELECT_FIELD_TYPE} />

        <div className="grid grid-cols-2 gap-4">
          {getAllFieldTypes({ size: 32 }).map((fieldType) => (
            <FieldType
              key={fieldType.id}
              id={fieldType.id}
              selected={editorState.selectFieldType.selected}
              onClick={editorState.selectFieldType.setSelected}
            />
          ))}
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            type="button"
            onClick={() => {
              editorState.selectFieldType.setIsOpen(false);
              editorState.selectFieldType.setSelected(0);
            }}
          >
            Annulla
          </Button>

          <Button
            type="button"
            onClick={() => {
              editorState.fieldEditor.setIsOpen(true);
            }}
          >
            Avanti
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
