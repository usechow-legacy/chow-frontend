"use client";

import { deleteContent } from "@/actions/content.actions";
import { deleteField } from "@/actions/fields.actions";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import Spinner from "@/components/ui/spinner";
import { CheckIcon, TrashIcon } from "@radix-ui/react-icons";
import { useAction } from "next-safe-action/hooks";
import { useParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export default function DeleteFieldAlert({ field }: { field: string }) {
  const params = useParams<{ project: string; model: string }>();
  const [open, setOpen] = useState(false);

  const { execute, isExecuting } = useAction(deleteField.bind(null, params.project, params.model), {
    onSuccess: () => {
      toast.success("Field deleted", { description: "The field has been successfully deleted." });
      setOpen(false);
    },
    onError: () => {
      toast.error("Error occured", {
        description: "An error occurred while deleting the field. Please try again later.",
      });
    },
  });

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button
          size="sm"
          variant="destructive"
          type="button"
          className="flex flex-row space-x-1 bg-transparent text-error-600 hover:bg-error-50"
          disabled={isExecuting}
        >
          {isExecuting ? <Spinner /> : <TrashIcon />}
          <span>Delete Field</span>
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Item?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. The selected item will be permanently removed.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Back</AlertDialogCancel>

          <AlertDialogAction
            className="flex flex-row space-x-1"
            type="button"
            disabled={isExecuting}
            onClick={(event) => {
              event.preventDefault();
              execute({ field });
            }}
          >
            {isExecuting ? <Spinner /> : <CheckIcon />}
            <span>Delete</span>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
