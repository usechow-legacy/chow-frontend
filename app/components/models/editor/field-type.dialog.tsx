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
import { Button } from "~/components/ui/button";
import { RadioGroup, RadioGroupItem } from "~/components/ui/radio-group";
import { Label } from "~/components/ui/label";
import { Tooltip, TooltipContent, TooltipTrigger } from "~/components/ui/tooltip";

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
          <DialogTitle>Field type</DialogTitle>
          <DialogDescription>Select the type of the field</DialogDescription>
        </DialogHeader>

        <input type="hidden" name="action" value={Actions.SELECT_FIELD_TYPE} />

        <RadioGroup
          defaultValue={editorState.selectFieldType.selected.toString()}
          className="grid grid-cols-2 gap-2"
          onValueChange={(value) => {
            editorState.selectFieldType.setSelected(parseInt(value));
          }}
        >
          {getAllFieldTypes({ size: 24 }).map((fieldType) => (
            <Tooltip>
              <TooltipTrigger>
                <div key={fieldType.id.toString()}>
                  <RadioGroupItem
                    value={fieldType.id.toString()}
                    id={`field-radio-${fieldType.id.toString()}`}
                    className="sr-only peer"
                    disabled={fieldType.comingSoon}
                  />
                  <Label
                    htmlFor={`field-radio-${fieldType.id.toString()}`}
                    className={`flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover py-6 peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary ${!fieldType.comingSoon && "hover:bg-accent hover:text-accent-foreground"}`}
                  >
                    {fieldType.icon}
                    <span className="mt-3">{fieldType.label}</span>
                  </Label>
                </div>
              </TooltipTrigger>
              <TooltipContent side="bottom" hidden={!fieldType.comingSoon}>
                <p>{fieldType.comingSoon ? "Coming soon" : fieldType.label}</p>
              </TooltipContent>
            </Tooltip>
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
            Cancel
          </Button>

          <Button
            type="button"
            onClick={() => {
              console.log(editorState.selectFieldType.selected);
              editorState.fieldEditor.setIsOpen(true);
            }}
          >
            Next
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
