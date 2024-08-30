"use client";

import { addMedia } from "@/actions/media.actions";
import { Button } from "@/components/ui/button";
import { DialogClose, DialogFooter } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import Spinner from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckIcon } from "@radix-ui/react-icons";
import { useParams } from "next/navigation";
import { Dispatch, SetStateAction, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const formSchema = z.object({
  file: typeof window === "undefined" ? z.any() : z.instanceof(FileList),
  name: z.string().min(3).max(255),
  description: z.string().min(1).max(255),
});

export default function AddMediaForm({
  dialogState,
}: {
  dialogState: { open: boolean; setOpen: Dispatch<SetStateAction<boolean>> };
}) {
  const params = useParams<{ project: string }>();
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
      dialogState.setOpen(false);
    }

    setPending(false);
  }

  const fileRef = form.register("file");

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className="px-4 py-4 space-y-4">
          <FormField
            control={form.control}
            name="file"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input type="file" placeholder="shadcn" {...fileRef} />
                </FormControl>
                <FormMessage className="col-start-2" />
              </FormItem>
            )}
          />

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
                      <Textarea placeholder="Tell us a little bit about yourself" className="resize-none" {...field} />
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
  );
}
