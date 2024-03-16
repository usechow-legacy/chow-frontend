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
import { RadioGroup, RadioGroupItem } from "~/components/ui/radio-group";
import { Label } from "~/components/ui/label";
import { HomeIcon } from "@radix-ui/react-icons";
import { useState } from "react";

export default function FieldTypeDialog() {
  const { ...editorState } = useEditorState((state) => state);

  const [selected, setSelected] = useState("0");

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

        <RadioGroup
          className="grid grid-cols-2 gap-2"
          onValueChange={(value) => {
            editorState.selectFieldType.setSelected(parseInt(value));
          }}
        >
          {getAllFieldTypes({ size: 24 }).map((fieldType) => (
            <div key={fieldType.id.toString()}>
              <RadioGroupItem
                value={fieldType.id.toString()}
                id={`field-radio-${fieldType.id.toString()}`}
                className="sr-only peer"
              />
              <Label
                htmlFor={`field-radio-${fieldType.id.toString()}`}
                className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover py-6 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
              >
                {fieldType.icon}
                <span className="mt-3">{fieldType.label}</span>
              </Label>
            </div>
          ))}
        </RadioGroup>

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
