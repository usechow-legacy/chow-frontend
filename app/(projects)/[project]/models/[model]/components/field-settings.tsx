"use client";

import React, { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CheckIcon, DotsHorizontalIcon } from "@radix-ui/react-icons";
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
import Spinner from "@/components/ui/spinner";
import { deleteField } from "@/actions/fields.actions";
import { useParams } from "next/navigation";
import { Field } from "@/lib/entities/field.entity";

export default function FieldSettings({ children, field }: { children: React.ReactNode; field: Field }) {
  const params = useParams<{ project: string; model: string }>();

  const [alertOpen, setAlertOpen] = useState(false);
  const [pending, setPending] = useState(false);

  return (
    <div className="flex flex-row items-center justify-between">
      {children}
      <AlertDialog open={alertOpen} onOpenChange={setAlertOpen}>
        <DropdownMenu>
          <DropdownMenuTrigger>
            <DotsHorizontalIcon />
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>Edit Field</DropdownMenuItem>
            <AlertDialogTrigger className="w-full cursor-pointer">
              <DropdownMenuItem className="text-error-600 focus:bg-error-50 focus:text-error-600 w-full">
                Delete Field
              </DropdownMenuItem>
            </AlertDialogTrigger>
          </DropdownMenuContent>
        </DropdownMenu>

        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Model?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. The selected field and all associated data will be permanently removed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="flex flex-row space-x-1"
              disabled={pending}
              onClick={async (event) => {
                event.preventDefault();
                setPending(true);
                await deleteField(params.project, params.model, field.physicalName);
                setAlertOpen(false);
                setPending(false);
              }}
            >
              {pending ? <Spinner /> : <CheckIcon />}
              <span>Delete</span>
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
