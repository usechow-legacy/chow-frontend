"use client";

import { Button } from "@/components/ui/button";
import { DialogClose, DialogFooter } from "@/components/ui/dialog";
import Spinner from "@/components/ui/spinner";
import { useFieldFormContext } from "@/contexts/field-form.context";

export default function FieldFormSubmit() {
  const { isExecuting } = useFieldFormContext();

  return (
    <DialogFooter className="p-4 border-t border-t-tertiary">
      <DialogClose asChild>
        <Button variant="ghost">Cancel</Button>
      </DialogClose>

      <Button type="submit" className="space-x-1" disabled={isExecuting}>
        {isExecuting ? <Spinner /> : <span>Add Field</span>}
      </Button>
    </DialogFooter>
  );
}
