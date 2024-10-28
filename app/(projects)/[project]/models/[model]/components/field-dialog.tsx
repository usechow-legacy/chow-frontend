import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { fieldData, FieldType } from "@/lib/enums/field-type.enum";
import CreateFieldForm from "../../components/create-field-form";
import FieldFormInputs from "./field-form-inputs";
import FieldFormSubmit from "./field-form-submit";
import { useState } from "react";

type Props = {
  children: React.ReactNode;
  fieldType: FieldType;
  closeDialog: () => void;
};

export default function FieldDialog({ children, fieldType, closeDialog }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>{children}</DialogTrigger>

      <DialogContent>
        <DialogHeader className="flex flex-row items-center p-4 space-x-4 border-b border-b-tertiary">
          <div className="flex items-center justify-center border border-tertiary rounded-md shadow-sm size-9">
            {fieldData[fieldType === FieldType.DECIMAL_NUMBER ? FieldType.NUMBER : fieldType].getIcon("size-5")}
          </div>

          <div>
            <DialogTitle>{`Add ${fieldData[
              fieldType === FieldType.DECIMAL_NUMBER ? FieldType.NUMBER : fieldType
            ].label.toLowerCase()} field`}</DialogTitle>
            <DialogDescription>Fill the form to add new field in this model</DialogDescription>
          </div>
        </DialogHeader>
        <CreateFieldForm
          entityType="models"
          fieldType={fieldType}
          closeDialog={() => {
            closeDialog();
            setOpen(false);
          }}
        >
          <FieldFormInputs fieldType={fieldType} />

          <FieldFormSubmit />
        </CreateFieldForm>
      </DialogContent>
    </Dialog>
  );
}
