import { UseFormReturn } from "react-hook-form";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import { FieldType } from "~/interfaces/fields/field.type";
import { Button } from "../ui/button";
import Wysiwyg from "../core/wysiwyg";
import { SetStateAction } from "react";

type Props = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  form: UseFormReturn<Record<string, string | number>, any, undefined>;
  currentField: FieldType;
};

export default function RichTextEditorDialog({ form, currentField }: Props) {
  return (
    <Dialog>
      <FormField
        control={form.control}
        name={currentField.physical_name}
        render={() => (
          <FormItem>
            <FormLabel>{currentField.logical_name}</FormLabel>
            <FormControl>
              <div>
                <DialogTrigger className="w-full">
                  <Button variant="outline" className="w-full" type="button">
                    Apri editor
                  </Button>
                </DialogTrigger>
              </div>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Inserisci il testo</DialogTitle>
          <DialogDescription>Aggiungi o modifica il testo</DialogDescription>
        </DialogHeader>

        {/* <Wysiwyg
        // value={""}
        // setValue={function (value: any): void {
        //   throw new Error("Function not implemented.");
        // }}
        /> */}
      </DialogContent>
    </Dialog>
  );
}
