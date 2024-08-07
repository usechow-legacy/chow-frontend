"use client";
import { createApiKey, updateApiKey } from "@/actions/settings.actions";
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
import Spinner from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { ApiKey } from "@/lib/entities/api-key.entity";
import { ServiceResponse } from "@/lib/types/service-response.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { PlusIcon } from "@radix-ui/react-icons";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const formSchema = z.object({
  name: z
    .string({
      required_error: "Name is required",
    })
    .min(3, {
      message: "Name must be at least 3 characters long",
    })
    .max(50, {
      message: "Name must be at most 50 characters long",
    }),
  description: z
    .string({
      required_error: "Description is required",
    })
    .min(3, {
      message: "Description must be at least 3 characters long",
    })
    .max(100, {
      message: "Description must be at most 100 characters long",
    }),
});

type Props = {
  action: "add" | "edit";
  apiKey?: ApiKey;
  children?: React.ReactNode;
};

export default function ApiKeyDialog({ action, apiKey, children }: Props) {
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const { project } = useParams<{ project: string }>();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (action === "add") {
      setLoading(true);
      const response = await createApiKey(project, values.name, values.description);
      if (response.success) {
        setOpen(false);
      }
      setLoading(false);
    } else {
      if (apiKey) {
        setLoading(true);
        const response = await updateApiKey(project, apiKey.id, values.name, values.description);
        if (response.success) {
          setOpen(false);
        }
        setLoading(false);
      }
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        setOpen(value);
        form.reset();
      }}
    >
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{action === "add" ? "Add new API Key" : "Edit API Key"}</DialogTitle>
          <DialogDescription>
            {action === "add" ? "Add a new API key to allow access to your project." : "Edit the API key details."}
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Frontend" {...field} />
                  </FormControl>
                  <FormDescription>Name of the API key.</FormDescription>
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
                    <Textarea placeholder="API key description" className="resize-none" {...field} />
                  </FormControl>
                  <FormDescription>Description of the API key.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button type="submit" className="flex flex-row space-x-2">
                {loading ? <Spinner /> : "Submit"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
