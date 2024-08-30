"use client";

import { addMedia, createMedia } from "@/actions/media.actions";
import { Button } from "@/components/ui/button";
import { DialogClose, DialogFooter } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import Spinner from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { createMediaSchema } from "@/schemas/media.schemas";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import { CheckIcon } from "@radix-ui/react-icons";
import Image from "next/image";
import { useParams } from "next/navigation";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import Dropzone from "react-dropzone";
import { Controller, useForm } from "react-hook-form";
import * as v from "valibot";

export default function AddMediaForm({
  dialogState,
}: {
  dialogState: { open: boolean; setOpen: Dispatch<SetStateAction<boolean>> };
}) {
  const params = useParams<{ project: string }>();

  // const {
  //   form,
  //   handleSubmitWithAction,
  //   resetFormAndAction,
  //   action: { isExecuting },
  // } = useHookFormAction(createMedia.bind(null, params.project), valibotResolver(createMediaSchema), {
  //   formProps: {
  //     mode: "onSubmit",
  //     defaultValues: {
  //       file: undefined,
  //       name: "",
  //       description: "",
  //     },
  //   },
  //   actionProps: {
  //     onSuccess: () => {
  //       // dialogState.setOpen(false);
  //       console.log("Media added successfully!");
  //     },
  //     onError: (error) => {
  //       console.error(error);
  //     },
  //   },
  // });

  const form = useForm<v.InferInput<typeof createMediaSchema>>({
    resolver: valibotResolver(createMediaSchema),
    defaultValues: {
      file: undefined,
    },
  });

  async function onSubmit(values: v.InferInput<typeof createMediaSchema>) {
    const body = new FormData();
    console.log(values);
    // body.append("file", values.file.item(0) as File);
    // body.append("name", values.name);
    // body.append("description", values.description);

    // const response = await addMedia(params.project, body);

    // if (!!response && !response.success && Array.isArray(response.errors)) {
    //   response.errors.forEach((error) => {
    //     form.setError(error.field, {
    //       message: error.message,
    //     });
    //   });
    // }

    // if (response.success) {
    //   form.reset();
    //   dialogState.setOpen(false);
    // }

    // setPending(false);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className="px-4 py-4 space-y-4">
          <div className="flex flex-col space-y-1">
            <Controller
              control={form.control}
              name="file"
              render={({ field }) => (
                <Dropzone
                  onDrop={
                    (acceptedFiles) => field.onChange(acceptedFiles[0])
                    // setFile({ data: acceptedFiles[0], preview: URL.createObjectURL(acceptedFiles[0]) })
                  }
                  multiple={false}
                >
                  {({ getRootProps, getInputProps }) => (
                    <section className="w-full">
                      <div
                        {...getRootProps()}
                        className="relative flex items-center justify-center w-full transition-colors rounded-lg cursor-pointer bg-gray-50 size-20 hover:bg-gray-100"
                      >
                        <input {...getInputProps()} />

                        {field.value ? (
                          <Image
                            src={URL.createObjectURL(field.value)}
                            alt="Project Logo"
                            className="object-contain w-full h-full p-2"
                            fill
                          />
                        ) : (
                          <span className="font-semibold text-gray-500 capitalize">Choose a file</span>
                        )}
                      </div>
                    </section>
                  )}
                </Dropzone>
              )}
            />

            {!!form.formState.errors.file?.message && <FormMessage>{form.formState.errors.file.message}</FormMessage>}
          </div>

          <div className="flex flex-col space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem className="grid grid-cols-[128px_1fr] space-y-1">
                  <div className="grid grid-cols-[128px_1fr] space-y-0 w-full col-span-2 items-center">
                    <FormLabel className="text-sm font-medium text-gray-500">Name</FormLabel>
                    <FormControl>
                      <Input placeholder="File name" {...field} />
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
                      <Textarea placeholder="File description" className="resize-none" {...field} />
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

          <Button type="submit" size="sm" className="space-x-1" disabled={false}>
            {false ? <Spinner /> : <CheckIcon />}
            <span>Upload Media</span>
          </Button>
        </DialogFooter>
      </form>
    </Form>
  );
}
