"use client";

import { addModel } from "@/actions/models.actions";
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
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Spinner from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { Section } from "@/lib/entities/section.entity";
import { getValueSlug } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckIcon, PlusIcon, StackIcon } from "@radix-ui/react-icons";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const formSchema = z.object({
  logicalName: z
    .string({ message: "Name must be a valid string." })
    .min(2, "Name must be at least 2 characters long.")
    .max(50, "Name must be at most 50 characters long."),
  physicalName: z
    .string({ message: "Identifier must be a valid string." })
    .min(2, "Identifier must be at least 2 characters long.")
    .max(50, "Identifier must be at most 50 characters long."),
  section: z.string({ message: "Select a valid section" }),
  description: z
    .string({
      message: "Description must be a valid string.",
    })
    .min(1, "Description must be at least 1 character long.")
    .max(255, "Description must be at most 255 characters long."),
});

export default function AddModel({ sections }: { sections: Array<Section> }) {
  const params = useParams<{ project: string }>();
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      logicalName: "",
      physicalName: "",
      section: "",
      description: "",
    },
  });

  const logicalName = form.watch("logicalName");

  useEffect(() => {
    form.setValue("physicalName", getValueSlug(logicalName));
  }, [form, logicalName]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setPending(true);
    const response = await addModel({
      project: params.project,
      logicalName: values.logicalName,
      physicalName: values.physicalName,
      section: Number.parseInt(values.section),
      description: values.description,
    });

    if (!response.success && response.errors && Array.isArray(response.errors)) {
      response.errors.forEach((error) => {
        form.setError(error.field, {
          message: error.message,
        });
      });
    }

    if (response.success) {
      setOpen(false);
      form.reset();
      if (response.data?.physicalName) {
        console.log(response.data?.physicalName);
        router.push(`/${params.project}/models/${response.data?.physicalName}`);
      }
    }

    setPending(false);
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        setOpen(value);
        form.reset();
      }}
    >
      <DialogTrigger>
        <div className="flex flex-row space-x-1 justify-center items-center text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded py-1 px-1.5 cursor-pointer transition-colors">
          <PlusIcon className="size-3.5" />
          <p className="text-xs">New Model</p>
        </div>
      </DialogTrigger>

      <DialogContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-2">
            <DialogHeader className="flex flex-row p-4 items-center space-x-4 border-b border-b-gray-200">
              <div className="size-9 flex items-center justify-center border border-gray-300 shadow-sm rounded-md">
                <StackIcon className="size-5" />
              </div>

              <div>
                <DialogTitle>Add new model</DialogTitle>
                <DialogDescription>Create a new model and start adding new data</DialogDescription>
              </div>
            </DialogHeader>

            <div className="p-4 space-y-4">
              <FormField
                control={form.control}
                name="logicalName"
                render={({ field }) => (
                  <FormItem className="grid grid-cols-[128px_1fr] space-y-1">
                    <div className="grid grid-cols-[128px_1fr] space-y-0 w-full col-span-2 items-center">
                      <FormLabel className="text-gray-500 font-medium text-sm">Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Name" className="w-full" {...field} />
                      </FormControl>
                    </div>
                    <FormMessage className="col-start-2" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="physicalName"
                render={({ field }) => (
                  <FormItem className="grid grid-cols-[128px_1fr] space-y-1">
                    <div className="grid grid-cols-[128px_1fr] space-y-0 w-full col-span-2 items-center">
                      <FormLabel className="text-gray-500 font-medium text-sm">Identifier</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Identifier"
                          className="w-full"
                          {...field}
                          onChange={(event) => field.onChange(getValueSlug(event.target.value))}
                        />
                      </FormControl>
                    </div>
                    <FormDescription className="col-start-2 text-xs text-gray-600 pt-1">
                      Must be unique and cannot be changed
                    </FormDescription>
                    <FormMessage className="col-start-2" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="section"
                render={({ field }) => (
                  <FormItem className="grid grid-cols-[128px_1fr] space-y-1">
                    <div className="grid grid-cols-[128px_1fr] space-y-0 w-full col-span-2 items-center">
                      <FormLabel className="text-gray-500 font-medium text-sm">Section</FormLabel>
                      <FormControl>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a section" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {sections.map((section) => (
                              <SelectItem key={section.id} value={section.id.toString()}>
                                {section.logicalName}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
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
                      <FormLabel className="text-gray-500 font-medium text-sm">Description</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Description" className="w-full resize-none" {...field} />
                      </FormControl>
                    </div>
                    <FormMessage className="col-start-2" />
                  </FormItem>
                )}
              />

              <FormMessage>{form.formState.errors.root?.message}</FormMessage>
            </div>

            <DialogFooter className="p-4 border-t border-t-gray-200">
              <DialogClose asChild>
                <Button size="sm" variant="ghost">
                  Cancel
                </Button>
              </DialogClose>

              <Button type="submit" size="sm" className="space-x-1" disabled={pending}>
                {pending ? <Spinner /> : <CheckIcon />}
                <span>Add Model</span>
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
