"use client";
import { updateLogo } from "@/actions/settings.actions";
import { Button } from "@/components/ui/button";
import { Dialog, DialogHeader, DialogContent, DialogTrigger, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Form, FormMessage } from "@/components/ui/form";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { updateLogoSchema } from "@/schemas/settings.schemas";
import Image from "next/image";
import { Controller, useForm } from "react-hook-form";
import Dropzone from "react-dropzone";
import { cn } from "@/lib/utils";
import { CopyIcon } from "@radix-ui/react-icons";
import Spinner from "@/components/ui/spinner";
import { useParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import * as v from "valibot";

export function UpdateLogoDialog() {
  const [isPending, setIsPending] = useState(false);
  const params = useParams<{ project: string }>();

  const form = useForm<v.InferInput<typeof updateLogoSchema>>({
    resolver: valibotResolver(updateLogoSchema),
    defaultValues: {
      logo: undefined,
    },
  });

  async function onSubmit(values: v.InferInput<typeof updateLogoSchema>) {
    setIsPending(true);
    const body = new FormData();
    body.append("file", values.logo);

    const response = await updateLogo(params.project, body);
    setIsPending(false);

    if (!response.success) {
      toast.error("Error occured", { description: "An error occurred while uploading logo, please try again later." });
    }

    if (response.success) {
      form.reset();
      toast.success("Uploaded!", { description: "Your logo has been uploaded successfully." });
    }
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="sm" className="text-primary-600 hover:text-primary-600 hover:bg-primary-50">
          Update
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader className="p-4 space-x-4">
          <DialogTitle>Update project logo</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="flex flex-col space-y-1">
              <Controller
                control={form.control}
                name="logo"
                render={({ field }) => (
                  <Dropzone onDrop={(acceptedFiles) => field.onChange(acceptedFiles[0])} multiple={false}>
                    {({ getRootProps, getInputProps }) => (
                      <section className="w-full aspect-video">
                        <div
                          {...getRootProps()}
                          className={cn(
                            "relative flex items-center justify-center w-full h-full border border-tertiary rounded-md cursor-pointer focus-within:ring-0",
                            field.value && "bg-secondary"
                          )}
                        >
                          <input {...getInputProps()} />

                          {field.value ? (
                            <Image
                              src={URL.createObjectURL(field.value)}
                              alt="Project Logo"
                              className="object-contain w-full h-full p-4"
                              fill
                            />
                          ) : (
                            <div className="flex flex-col items-center justify-center space-y-3 text-center">
                              <div className="p-3 border border-tertiary rounded-md w-min">
                                <CopyIcon className="text-dark-gray size-6" />
                              </div>

                              <div className="flex flex-col space-y-1">
                                <h2 className="text-xs font-medium">Choose a file or drag & drop it here</h2>
                                <p className="text-xs text-dark-gray">50 MB max file size</p>
                              </div>
                            </div>
                          )}
                        </div>
                      </section>
                    )}
                  </Dropzone>
                )}
              />
              {!!form.formState.errors.logo?.message && <FormMessage>{form.formState.errors.logo.message}</FormMessage>}
            </div>
            <DialogFooter className="p-4 border-t border-t-tertiary">
              <Button type="submit" disabled={isPending}>
                {isPending ? <Spinner /> : <span>Upload</span>}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
