"use client";

import { addMedia } from "@/actions/media.actions";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import Spinner from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckIcon, ImageIcon, PlusIcon } from "@radix-ui/react-icons";
import { useParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import AddMediaForm from "./add-media-form";

const formSchema = z.object({
  file: typeof window === "undefined" ? z.any() : z.instanceof(FileList),
  name: z.string().min(3).max(255),
  description: z.string().min(1).max(255),
});

export default function AddMedia() {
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
