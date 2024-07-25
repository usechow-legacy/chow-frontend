"use client";

import { addModel } from "@/actions/models.actions";
import { Button } from "@/components/ui/button";
import {
  Dialog,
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
import { zodResolver } from "@hookform/resolvers/zod";
import { DialogClose } from "@radix-ui/react-dialog";
import { PlusIcon } from "@radix-ui/react-icons";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import slugify from "slugify";
import { z } from "zod";

const formSchema = z.object({
  logicalName: z.string().min(2).max(50),
  physicalName: z.string().min(2).max(50),
  description: z.string().min(1).max(255),
  section: z.string(),
});

export default function AddModel({ sections }: { sections: Array<Section> }) {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const params = useParams<{ project: string }>();
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      logicalName: "",
      physicalName: "",
      description: "",
      section: "",
    },
  });

  const logicalName = form.watch("logicalName");

  useEffect(() => {
    if (logicalName) {
      form.setValue("physicalName", slugify(logicalName.toLowerCase(), "_"));
      if (logicalName.length > 2) {
        form.trigger("physicalName");
      }
    }
  }, [form, logicalName]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setPending(true);
    const response = await addModel({ project: params.project, ...values, section: Number.parseInt(values.section) });
    if (!!response && !response.success && Array.isArray(response.errors)) {
      response.errors.forEach((error) => {
        form.setError(error.field, {
          message: error.message,
        });
      });
    }

    if (response.success && response.data) {
      form.reset();
      setOpen(false);
      router.push(`/${params.project}/models/${response.data.physicalName}`);
    }

    setPending(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="ghost" className="space-x-1">
          <PlusIcon className="size-3" />
          <span>Add model</span>
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add model</DialogTitle>
          <DialogDescription>Fill the inputs to add a new model in this project.</DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="logicalName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Articles" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="physicalName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Identifier</FormLabel>
                  <FormControl>
                    <Input placeholder="articles" {...field} disabled />
                  </FormControl>
                  <FormDescription>Model identifier, automatically generated</FormDescription>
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
                    <Textarea placeholder="Description" {...field} className="resize-none" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="section"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Section</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a section" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {sections.map((section) => (
                        <SelectItem key={section.id} value={section.id.toString()}>
                          <p>{section.logicalName}</p>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <DialogClose asChild>
                <Button variant="ghost" size="sm">
                  Cancel
                </Button>
              </DialogClose>
              <Button size="sm" type="submit">
                {pending ? <Spinner /> : "Add model"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
