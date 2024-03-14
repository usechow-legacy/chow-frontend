import { ReloadIcon } from "@radix-ui/react-icons";
import { useFetcher } from "@remix-run/react";
import { useEffect, useState } from "react";
import slugify from "slugify";
import { Button } from "~/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "~/components/ui/input";
import Actions from "~/constants/actions.constants";
import { ServiceResponse } from "~/interfaces/core.type";
import useEditorState from "~/store/editor.store";
import { generateRandomSmallHash } from "~/utils";
import Spinner from "~/components/ui/spinner";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "~/components/ui/form";
import { AddSectionSchemaType, addSectionSchema } from "~/schemas/section.schema";

type Props = {
  value?: string;
  setValue?: (value: string) => void;
};

export default function SectionDialog({ value, setValue }: Props) {
  const fetcher = useFetcher();
  const { sectionDialogState } = useEditorState((state) => state);
  const [loading, setLoading] = useState(false);

  const form = useForm<AddSectionSchemaType>({
    resolver: zodResolver(addSectionSchema),
    defaultValues: {
      logicalName: value || "",
      physicalName: "",
    },
  });

  const logicalName = form.watch("logicalName");

  useEffect(() => {
    if (logicalName) {
      form.setValue("physicalName", slugify(logicalName.toLowerCase(), "_"));
    }
  }, [logicalName]);

  function onSubmit(values: AddSectionSchemaType) {
    const body = new FormData();
    body.append("logical_name", values.logicalName);
    body.append("physical_name", values.physicalName);
    body.append("section_for", sectionDialogState.type);
    body.append("action", Actions.ADD_SECTION);

    fetcher.submit(body, {
      method: "POST",
      encType: "multipart/form-data",
    });
  }

  useEffect(() => {
    if (fetcher && fetcher.data && fetcher.state === "idle") {
      const response = fetcher.data as ServiceResponse<{ [key: string]: string }>;

      if (response.success) {
        if (setValue) {
          setValue(response.data.physical_name);
        }
        sectionDialogState.setOpenAndType(false, "");
        form.reset();
      } else {
        Object.keys(response.data).forEach((key) => {
          form.setError(key as "logicalName" | "physicalName" | "root", {
            message: response.data[key],
          });
        });
      }
    }

    setLoading(fetcher.state === "submitting" || fetcher.state === "loading");
  }, [fetcher]);

  return (
    <Dialog open={sectionDialogState.isOpen} onOpenChange={(value) => sectionDialogState.setIsOpen(value)}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Aggiungi una nuova sezione</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="logicalName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nome</FormLabel>
                  <FormControl>
                    <Input placeholder="Blog" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="physicalName"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>Identificatore</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input className="pr-9" placeholder="acme_project" disabled {...field} />

                      <ReloadIcon
                        className="absolute right-0 top-0 m-2.5 h-4 w-4 text-muted-foreground cursor-pointer"
                        onClick={() => {
                          if (logicalName === "") return;
                          form.setValue(
                            "physicalName",
                            slugify(`${logicalName.toLowerCase()}_${generateRandomSmallHash()}`, "_"),
                          );
                        }}
                      />
                    </div>
                  </FormControl>
                  <FormDescription>Identificatore del progetto, viene generato in automatico</FormDescription>
                  <FormMessage>{form.formState.errors.root?.message}</FormMessage>
                </FormItem>
              )}
            />

            <DialogFooter className="mt-4">
              <div className="flex flex-row justify-end space-x-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    sectionDialogState.setOpenAndType(false, "");
                    form.reset();
                  }}
                >
                  Annulla
                </Button>

                <Button type="submit">{loading ? <Spinner /> : "Aggiungi"}</Button>
              </div>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
