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
import Image from "next/image";
import { useParams } from "next/navigation";
import { useState } from "react";
import Dropzone from "react-dropzone";
import { useForm } from "react-hook-form";
import { z } from "zod";

const formSchema = z.object({
  name: z.string().min(3).max(255),
  description: z.string().min(1).max(255),
});

export default function AddMedia() {
  const params = useParams<{ project: string }>();
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const [logo, setLogo] = useState<{ file: File | undefined; preview: string }>({ file: undefined, preview: "" });
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setPending(true);
    const body = new FormData();
    if (logo.file) {
      body.append("file", logo.file);
    }
    body.append("name", values.name);
    body.append("description", values.description);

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

  const name = form.watch("name");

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

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="px-4 py-4 space-y-4">
              <Dropzone
                onDrop={(acceptedFiles) =>
                  setLogo({ file: acceptedFiles[0], preview: URL.createObjectURL(acceptedFiles[0]) })
                }
                multiple={false}
                accept={{
                  "image/*": [],
                }}
              >
                {({ getRootProps, getInputProps }) => (
                  <section className="w-full">
                    <div
                      {...getRootProps()}
                      className="relative flex items-center justify-center transition-colors rounded-lg cursor-pointer bg-gray-50 size-20 hover:bg-gray-100 w-full"
                    >
                      <input {...getInputProps()} />

                      {logo.preview ? (
                        <Image
                          src={logo.preview}
                          alt="Project Logo"
                          className="object-contain w-full h-full p-2"
                          fill
                        />
                      ) : (
                        <span className="font-semibold text-gray-500 capitalize">{name.charAt(0) || "A"}</span>
                      )}
                    </div>
                  </section>
                )}
              </Dropzone>
              {logo.preview ? (
                <p
                  className="text-xs text-gray-500 underline cursor-pointer hover:text-gray-900"
                  onClick={() => setLogo({ file: undefined, preview: "" })}
                >
                  Remove Logo
                </p>
              ) : (
                <p className="text-xs text-gray-500">Upload your logo</p>
              )}
              <div className="flex flex-col space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem className="grid grid-cols-[128px_1fr] space-y-1">
                      <div className="grid grid-cols-[128px_1fr] space-y-0 w-full col-span-2 items-center">
                        <FormLabel className="text-sm font-medium text-gray-500">Name</FormLabel>
                        <FormControl>
                          <Input placeholder="shadcn" {...field} />
                        </FormControl>
                      </div>
                      <FormMessage className="col-start-2" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem className="grid grid-cols-[128px_1fr] space-y-1">
                      <div className="grid grid-cols-[128px_1fr] space-y-0 w-full col-span-2 items-center">
                        <FormLabel className="text-sm font-medium text-gray-500">Description</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Tell us a little bit about yourself"
                            className="resize-none"
                            {...field}
                          />
                        </FormControl>
                      </div>

                      <FormMessage className="col-start-2" />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <DialogFooter className="p-4 border-t border-t-gray-200">
              <DialogClose asChild>
                <Button size="sm" variant="ghost">
                  Cancel
                </Button>
              </DialogClose>

              <Button type="submit" size="sm" className="space-x-1" disabled={pending}>
                {pending ? <Spinner /> : <CheckIcon />}
                <span>Upload Media</span>
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
