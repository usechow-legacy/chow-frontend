import { useFetcher } from "@remix-run/react";
import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "~/components/ui/dialog";
import Actions from "~/constants/actions.constants";
import useMediaStore from "~/store/media.store";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "~/components/ui/form";
import { Input } from "~/components/ui/input";
import { Button } from "~/components/ui/button";
import { Textarea } from "~/components/ui/textarea";
import { ServiceResponse } from "~/interfaces/core.type";
import Spinner from "~/components/ui/spinner";
import { useToast } from "~/components/ui/use-toast";

const formSchema = z.object({
  name: z
    .string({
      required_error: "Il nome del file è obbligatorio",
    })
    .min(3, { message: "Il nome del file deve contenere almeno 3 caratteri" })
    .max(50, { message: "Il nome del file deve contenere al massimo 50 caratteri" }),
  path: z.string(),
  description: z
    .string({
      required_error: "La descrizione del file è obbligatoria",
    })
    .min(3, { message: "La descrizione del file deve contenere almeno 3 caratteri" })
    .max(255, { message: "La descrizione del file deve contenere al massimo 255 caratteri" }),
});

export default function EditMediaDialog() {
  const fetcher = useFetcher();
  const { toast } = useToast();
  const { editMediaDialogState } = useMediaStore((state) => state);
  const [formState, setFormState] = useState({
    [Actions.EDIT_MEDIA]: {
      isLoading: false,
    },
    [Actions.DELETE_MEDIA]: {
      isLoading: false,
    },
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      path: "",
      description: "",
    },
  });

  useEffect(() => {
    if (editMediaDialogState.isOpen) {
      form.setValue("name", editMediaDialogState.media?.name || "");
      form.setValue("path", editMediaDialogState.media?.resource_name || "");
      form.setValue("description", editMediaDialogState.media?.description || "");
    }
  }, [editMediaDialogState.isOpen]);

  function onSubmit(values: z.infer<typeof formSchema>) {
    if (!editMediaDialogState.media?.id) {
      form.setError("root", {
        type: "manual",
        message: "Errore durante il caricamento del file, riprova più tardi.",
      });
    }

    setFormState({
      ...formState,
      [Actions.EDIT_MEDIA]: {
        isLoading: true,
      },
    });

    const body = new FormData();
    body.append("action", Actions.EDIT_MEDIA);
    body.append("id", editMediaDialogState.media?.id.toString() || "");
    body.append("name", values.name);
    body.append("description", values.description);

    fetcher.submit(body, {
      method: "post",
      encType: "multipart/form-data",
    });
  }

  useEffect(() => {
    if (fetcher && fetcher.data && fetcher.state === "idle") {
      setFormState({
        [Actions.DELETE_MEDIA]: {
          isLoading: false,
        },
        [Actions.EDIT_MEDIA]: {
          isLoading: false,
        },
      });
      const response = fetcher.data as ServiceResponse<{ [key: string]: string }>;

      if (response.success) {
        editMediaDialogState.setIsOpen(false);
        form.reset();

        switch (response.action) {
          case Actions.EDIT_MEDIA:
            {
              toast({
                title: "File modificato",
                description: "Il file è stato modificato con successo.",
              });
            }
            break;
          case Actions.DELETE_MEDIA: {
            toast({
              title: "File eliminato",
              description: "Il file è stato eliminato con successo.",
            });
            break;
          }
        }
      } else {
        Object.keys(response.data).forEach((key) => {
          form.setError(key as "name" | "description" | "root", {
            message: response.data[key],
          });
        });
      }
    }
  }, [fetcher]);

  return (
    <Dialog
      open={editMediaDialogState.isOpen}
      onOpenChange={() => {
        editMediaDialogState.setIsOpen(false);
        form.reset();
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Modifica il file</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <img
              src={editMediaDialogState.media?.url}
              alt={editMediaDialogState.media?.description}
              className="object-contain w-full rounded-lg aspect-video bg-muted"
            />

            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nome</FormLabel>
                  <FormControl>
                    <Input placeholder="Inserisci il nome" {...field} />
                  </FormControl>
                  <FormDescription>Nome del file</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="path"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Identificatore</FormLabel>
                  <FormControl>
                    <Input {...field} disabled />
                  </FormControl>
                  <FormDescription>Identificatore del file</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Descrizione</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Descrizione del campo" className="resize-none" {...field} />
                  </FormControl>
                  <FormDescription>Descrizione del file</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => {
                  editMediaDialogState.setIsOpen(false);
                  form.reset();
                }}
              >
                Annulla
              </Button>

              <Button
                type="button"
                variant="destructive"
                className="bg-white border border-destructive text-destructive hover:bg-destructive hover:text-white"
                onClick={() => {
                  if (!editMediaDialogState.media || !editMediaDialogState.media.id) return;
                  const body = new FormData();
                  body.append("id", editMediaDialogState.media.id.toString());
                  body.append("action", Actions.DELETE_MEDIA);
                  fetcher.submit(body, {
                    method: "post",
                    encType: "multipart/form-data",
                  });
                  setFormState({
                    ...formState,
                    [Actions.DELETE_MEDIA]: {
                      isLoading: true,
                    },
                  });
                }}
              >
                {formState[Actions.DELETE_MEDIA].isLoading ? <Spinner /> : "Elimina"}
              </Button>

              <Button type="submit">{formState[Actions.EDIT_MEDIA].isLoading ? <Spinner /> : "Salva"}</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
