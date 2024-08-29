"use client";

import { deleteContent } from "@/actions/content.actions";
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
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export default function DeleteItemAlert({
  disabled = false,
  item,
}: {
  disabled?: boolean;
  item: Record<string, unknown>;
}) {
  const params = useParams<{ project: string; model: string }>();
  const [open, setOpen] = useState(false);

  const { execute, isExecuting } = useAction(deleteContent.bind(null, params.project, params.model), {
    onSuccess: () => {
      toast.success("Item deleted", { description: "The item has been successfully deleted." });
      setOpen(false);
    },
    onError: () => {
      toast.error("Error occured", {
        description: "An error occurred while deleting the item. Please try again later.",
      });
    },
  });

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button
          size="sm"
          variant="destructive"
          className="space-x-1 bg-white hover:bg-error-50 text-error-600"
          disabled={disabled}
        >
          <TrashIcon />
          <span>Delete Item</span>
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
              execute({ id: item.id as number });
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
