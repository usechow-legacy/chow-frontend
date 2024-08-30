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
import { createApiKeySchema } from "@/schemas/settings.schemas";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { zodResolver } from "@hookform/resolvers/zod";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import { Component1Icon, PlusIcon } from "@radix-ui/react-icons";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { z } from "zod";

export default function AddApiKey({ children }: { children: React.ReactNode }) {
  const { project } = useParams<{ project: string }>();
  const [open, setOpen] = useState(false);

  const {
    form,
    handleSubmitWithAction,
    resetFormAndAction,
    action: { isExecuting },
  } = useHookFormAction(createApiKey.bind(null, project), valibotResolver(createApiKeySchema), {
    formProps: {
      mode: "onSubmit",
      defaultValues: {
        name: "",
        description: "",
      },
    },
    actionProps: {
      onSuccess: () => {
        toast.success("Added!", { description: "The API key has been successfully created." });
        setOpen(false);
        resetFormAndAction();
      },
      onError: () => {
        toast.error("Error occured", {
          description: "An error occurred while creating the API key. Please try again later.",
        });
      },
    },
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader className="flex flex-row items-center p-4 space-x-4 border-b border-b-gray-200">
          <div className="flex items-center justify-center border border-gray-300 rounded-md shadow-sm size-9">
            <Component1Icon className="size-5" />
          </div>
          <div>
            <DialogTitle>Add new API Key</DialogTitle>
            <DialogDescription>Add a new API key to allow access to your project.</DialogDescription>
          </div>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={handleSubmitWithAction} className="p-4 space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Frontend" {...field} />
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
                    <Textarea placeholder="API key description" className="resize-none" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <DialogClose asChild>
                <Button size="sm" variant="outline">
                  Cancel
                </Button>
              </DialogClose>
              <Button type="submit" size="sm" className="flex flex-row space-x-1" disabled={isExecuting}>
                {isExecuting ? <Spinner /> : <PlusIcon />}
                <span>Add API Key</span>
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
