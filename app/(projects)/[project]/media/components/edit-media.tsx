"use client";

import { deleteMedia, updateMedia } from "@/actions/media.actions";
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
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import Spinner from "@/components/ui/spinner";
import { Media } from "@/lib/entities/media.entity";
import { zodResolver } from "@hookform/resolvers/zod";
import { useParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const formSchema = z.object({
  name: z
    .string({
      required_error: "File name is required",
    })
    .min(3, { message: "File name must include at least 3 characters" })
    .max(50, { message: "File name must be 50 characters or less" }),
  path: z.string(),
  description: z
    .string({
      required_error: "File description is required",
    })
    .min(3, {
      message: "File description must contain at least 3 characters",
    })
    .max(255, {
      message: "File description must be 255 characters or less",
    }),
});

export default function EditMedia({ media, children }: { media: Media; children: React.ReactNode }) {
  const [pending, setPending] = useState({ update: false, delete: false });
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: media.name,
      description: media.description,
      path: media.resourceName,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setPending({ update: true, delete: false });
    const response = await updateMedia(project, media.id, values.name, values.description);
    if (response.success) {
      form.reset();
      setOpen(false);
    }
    setPending({ update: false, delete: false });
  }

  const { project } = useParams<{ project: string }>();
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit File</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <img src={media.url} alt={media.name} className="object-contain w-full rounded-lg aspect-video bg-muted" />
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="shadcn" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="path"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Identifier</FormLabel>
                  <FormControl>
                    <Input {...field} disabled />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Input placeholder="shadcn" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter className="flex flex-row justify-end space-x-2">
              <DialogClose asChild>
                <Button size="sm" variant="outline">
                  Cancel
                </Button>
              </DialogClose>

              <Button
                type="button"
                variant="destructive"
                className="bg-white border border-destructive text-destructive hover:bg-destructive hover:text-white"
                size="sm"
                onClick={async () => {
                  setPending({ update: false, delete: true });
                  const response = await deleteMedia(project, media.id);
                  if (response.success) {
                    form.reset();
                    setOpen(false);
                  }
                  setPending({ update: false, delete: false });
                }}
              >
                {pending.delete ? <Spinner /> : "Delete"}
              </Button>

              <Button type="submit" size="sm">
                {pending.update ? <Spinner /> : "Update"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
