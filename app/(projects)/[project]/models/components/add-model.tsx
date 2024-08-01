"use client";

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
import { Textarea } from "@/components/ui/textarea";
import { Section } from "@/lib/entities/section.entity";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckIcon, PlusIcon, StackIcon } from "@radix-ui/react-icons";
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
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      logicalName: "",
      physicalName: "",
      section: "",
      description: "",
    },
  });

  // 2. Define a submit handler.
  function onSubmit(values: z.infer<typeof formSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    console.log(values);
  }

  return (
    <Dialog>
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
                        <Input placeholder="Identifier" className="w-full" {...field} />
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
            </div>

            <DialogFooter className="p-4 border-t border-t-gray-200">
              <DialogClose asChild>
                <Button size="sm" variant="ghost">
                  Cancel
                </Button>
              </DialogClose>

              <Button type="submit" size="sm" className="space-x-1">
                <CheckIcon />
                <span>Add Model</span>
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
