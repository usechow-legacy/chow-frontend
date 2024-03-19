import { DialogTitle } from "@radix-ui/react-dialog";
import { useFetcher } from "@remix-run/react";
import { filesize } from "filesize";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "~/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader } from "~/components/ui/dialog";
import Actions from "~/constants/actions.constants";
import type { ServiceResponse } from "~/interfaces/core.type";
import useMediaStore from "~/store/media.store";
import { Form, FormControl, FormField, FormItem, FormMessage } from "~/components/ui/form";
import { Input } from "~/components/ui/input";
import { Muted, Paragraph } from "~/components/typography";
import { Cross2Icon } from "@radix-ui/react-icons";
import { useEffect, useState } from "react";
import Spinner from "~/components/ui/spinner";

const formSchema = z.object({
  file: z
    .custom<FileList>((value) => value instanceof FileList, {
      message: "Devi selezionare un file.",
    })
    .refine((value) => value.length > 0, {
      message: "Devi selezionare un file.",
    }),
});

type Props = {
  action: Actions;
};

export default function AddMediaDialog({ action }: Props) {
  const { mediaDialogState } = useMediaStore((state) => state);
  const fetcher = useFetcher<ServiceResponse<{ [key: string]: string }>>();
  const [loading, setLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      file: undefined,
    },
  });

  const selectedFile = form.watch("file");
  const fileRef = form.register("file");

  function onSubmit(values: z.infer<typeof formSchema>) {
    const body = new FormData();
    body.append("action", action);
    body.append("file", values.file.item(0) as File);
    body.append("name", values.file.item(0)?.name as string);

    fetcher.submit(body, {
      method: "POST",
      encType: "multipart/form-data",
    });
  }

  useEffect(() => {
    if (fetcher && fetcher.data && fetcher.state === "idle") {
      const response = fetcher.data as ServiceResponse<{ [key: string]: string }>;

      if (response.success) {
        mediaDialogState.setIsOpen(false);
        form.reset();
      } else {
        Object.keys(response.data).forEach((key) => {
          form.setError(key as "file", {
            message: response.data[key],
          });
        });
      }
    }

    setLoading(fetcher.state === "submitting" || fetcher.state === "loading");
  }, [fetcher]);

  return (
    <Dialog
      open={mediaDialogState.isOpen}
      onOpenChange={(value) => {
        mediaDialogState.setIsOpen(value);
        form.reset();
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Aggiungi un file</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="file"
              render={() => (
                <FormItem>
                  <FormControl>
                    <div className="relative flex flex-col items-center justify-center h-48 mt-4 border border-black border-dashed rounded-lg">
                      <Paragraph>Clicca qui per caricare un file oppure trascinane uno</Paragraph>
                      <Muted>Massima dimensione del file 50MB</Muted>

                      <Input type="file" className="absolute inset-0 h-full opacity-0 cursor-pointer" {...fileRef} />
                    </div>
                  </FormControl>
                  <FormMessage>{form.formState.errors.root?.message}</FormMessage>
                </FormItem>
              )}
            />

            {selectedFile && Array.from(selectedFile).length > 0 && (
              <div className="space-y-2 overflow-scroll max-h-64">
                {Array.from(selectedFile).map((file) => (
                  <div
                    key={file.name}
                    className="flex flex-col w-full px-4 py-2 space-y-4 border rounded-lg border-gray-84"
                  >
                    <div className="flex flex-row items-center justify-between w-full space-x-2">
                      <div>
                        <Paragraph>{file.name}</Paragraph>
                        <Muted>{filesize(file.size)}</Muted>
                      </div>

                      <Cross2Icon
                        className="cursor-pointer stroke-1"
                        onClick={() => {
                          form.reset({ file: undefined });
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => {
                  mediaDialogState.setIsOpen(false);
                  form.reset();
                }}
              >
                Chiudi
              </Button>

              <Button type="submit">{loading ? <Spinner /> : "Carica file"}</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
