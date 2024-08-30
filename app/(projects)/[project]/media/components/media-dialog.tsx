"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ImageIcon, PlusIcon } from "@radix-ui/react-icons";
import { useState } from "react";
import AddMediaForm from "./add-media-form";

export default function MediaDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="flex flex-row space-x-1.5">
          <PlusIcon className="size-3.5" />
          <span>Upload media</span>
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader className="flex flex-row items-center p-4 space-x-4 border-b border-b-gray-200">
          <div className="flex items-center justify-center text-gray-600 border border-gray-100 rounded-md shadow-sm size-10">
            <ImageIcon className="size-5" />
          </div>

          <div>
            <DialogTitle>Upload File</DialogTitle>
            <DialogDescription>Add your files here. Max file size is 50 MB.</DialogDescription>
          </div>
        </DialogHeader>

        <AddMediaForm dialogState={{ open, setOpen }} />
      </DialogContent>
    </Dialog>
  );
}
