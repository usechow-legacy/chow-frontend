import { zodResolver } from "@hookform/resolvers/zod";
import { PlusIcon } from "@radix-ui/react-icons";
import { useFetcher } from "@remix-run/react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "~/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "~/components/ui/dialog";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "~/components/ui/form";
import { Input } from "~/components/ui/input";
import Spinner from "~/components/ui/spinner";
import { Textarea } from "~/components/ui/textarea";
import { useToast } from "~/components/ui/use-toast";
import Actions from "~/constants/actions.constants";
import { ServiceResponse } from "~/interfaces/core.type";
import { ApiKey } from "~/lib/entities/api-key.entity";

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
  action: Actions.ADD_API_KEY | Actions.EDIT_API_KEY;
  apiKey?: ApiKey;
  dialogState?: {
    open: boolean;
    setOpen: (value: boolean) => void;
  };
};

export default function ApiKeyDialog({ action, apiKey, dialogState }: Props) {
  const fetcher = useFetcher();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(dialogState ? dialogState.open : false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    fetcher.submit(
      {
        id: apiKey?.id || "",
        action: action,
        name: values.name,
        description: values.description,
      },
      {
        method: "POST",
        encType: "application/json",
      },
    );
  }

  useEffect(() => {
    if (dialogState) {
      setOpen(dialogState.open);

      if (dialogState.open && apiKey) {
        form.setValue("name", apiKey.name);
        form.setValue("description", apiKey.description);
      }
    }
  }, [dialogState?.open]);

  useEffect(() => {
    if (fetcher && fetcher.data && fetcher.state === "idle") {
      const response = fetcher.data as ServiceResponse<{ [key: string]: string }>;

      if (response.success) {
        if (action === Actions.ADD_API_KEY) {
          setOpen(false);

          toast({
            title: "API Key added",
            description: "The API key has been successfully added.",
          });
        } else {
          dialogState?.setOpen(false);

          toast({
            title: "API Key updated",
            description: "The API key has been successfully updated.",
          });
        }
        form.reset();
      } else {
        Object.keys(response.data).forEach((key) => {
          form.setError(key as "name" | "description" | "root", {
            message: response.data[key],
          });
        });
      }
    }

    setLoading(fetcher.state === "submitting" || fetcher.state === "loading");
  }, [fetcher]);

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        if (action === Actions.ADD_API_KEY) {
          setOpen(value);
        } else {
          dialogState?.setOpen(value);
        }
        form.reset();
      }}
    >
      {action === Actions.ADD_API_KEY && (
        <DialogTrigger asChild>
          <Button
            className="flex flex-row space-x-1"
            type="button"
            size="sm"
            onClick={() => {
              setOpen(true);
            }}
          >
            <PlusIcon className="w-3.5 h-3.5" />
            <span>Add API Key</span>
          </Button>
        </DialogTrigger>
      )}
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{action === Actions.ADD_API_KEY ? "Add new API Key" : "Edit API Key"}</DialogTitle>
          <DialogDescription>
            {action === Actions.ADD_API_KEY
              ? "Add a new API key to allow access to your project."
              : "Edit the API key details."}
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
                {loading ? <Spinner className="w-2 h-2" /> : "Submit"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
