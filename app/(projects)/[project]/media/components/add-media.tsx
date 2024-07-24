"use client";

import { addMedia } from "@/actions/media.actions";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import Spinner from "@/components/ui/spinner";
import { zodResolver } from "@hookform/resolvers/zod";
import { Cross2Icon } from "@radix-ui/react-icons";
import { filesize } from "filesize";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const formSchema = z.object({
  file: z
    .custom<FileList>((value) => value instanceof FileList, {
      message: "You must select a file.",
    })
    .refine((value) => value.length > 0, {
      message: "You must select a file.",
    }),
});

export default function AddMedia({ params }: { params: { project: string } }) {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      file: undefined,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setPending(true);
    const body = new FormData();
    body.append("file", values.file.item(0) as File);

    const response = await addMedia(params.project, body);

    if (!!response && !response.success && Array.isArray(response.errors)) {
      response.errors.forEach((error) => {
        form.setError(error.field, {
          message: error.message,
        });
      });
    }

    if (response.success) {
      form.reset();
      setOpen(false);
    }

    setPending(false);
  }

  const selectedFile = form.watch("file");
  const fileRef = form.register("file");

  return (
    <Dialog open={open} onOpenChange={(value) => setOpen(value)}>
      <DialogTrigger asChild>
        <Button size="sm">Upload file</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Upload File</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="file"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <div className="relative flex flex-col items-center justify-center h-48 mt-4 border border-black border-dashed rounded-lg">
                      <p>Click here or drag and drop a file to upload it</p>
                      <p className="text-muted-foreground">Maximum file size: 50MB</p>

                      <Input type="file" className="absolute inset-0 h-full opacity-0 cursor-pointer" {...fileRef} />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {selectedFile && Array.from(selectedFile).length > 0 && (
              <div className="mt-4 space-y-2 overflow-y-auto no-scrollbar max-h-64">
                {Array.from(selectedFile).map((file) => (
                  <div
                    key={file.name}
                    className="flex flex-col w-full px-4 py-2 space-y-4 border rounded-lg border-muted"
                  >
                    <div className="flex flex-row items-center justify-between w-full space-x-2">
                      <div>
                        <p>{file.name}</p>
                        <p className="text-muted-foreground text-sm">{filesize(file.size)}</p>
                      </div>

                      <Cross2Icon
                        className="cursor-pointer stroke-1"
                        onClick={() => {
                          form.reset({ file: undefined });
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            <DialogFooter className="flex flex-row justify-end space-x-2">
              <DialogClose asChild>
                <Button size="sm" variant="outline">
                  Cancel
                </Button>
              </DialogClose>

              <Button type="submit" size="sm">
                {pending ? <Spinner /> : "Upload file"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
