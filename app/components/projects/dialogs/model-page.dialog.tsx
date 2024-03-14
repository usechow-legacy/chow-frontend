import { useEffect, useState } from "react";
import { ReloadIcon } from "@radix-ui/react-icons";
import { useFetcher } from "@remix-run/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import slugify from "slugify";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Actions from "~/constants/actions.constants";
import type { SectionType } from "~/interfaces/models/section.type";
import useEditorState from "~/store/editor.store";
import useModelsState from "~/store/models.store";
import { generateRandomSmallHash } from "~/utils";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "~/components/ui/dialog";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "~/components/ui/form";
import Spinner from "~/components/ui/spinner";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/components/ui/select";
import { ModelSchemaType, modelSchema } from "~/schemas/models.schema";

type Props = {
  sections: Array<SectionType>;
  modelId?: number;
};

export default function ModelPageDialog({ sections, modelId }: Props) {
  const fetcher = useFetcher();
  const models = useModelsState((state) => state.models);
  const { modelDialogState } = useEditorState((state) => state);

  useEffect(() => {
    form.setValue("logicalName", modelDialogState.model?.logical_name || "");
    form.setValue("physicalName", modelDialogState.model?.physical_name || "");
    form.setValue("description", modelDialogState.model?.description || "");
    form.setValue("section", modelDialogState.model?.section_id.toString() || "");
  }, [modelDialogState.isOpen]);

  const form = useForm<ModelSchemaType>({
    resolver: zodResolver(modelSchema),
    defaultValues: {
      logicalName: "",
      physicalName: "",
      description: "",
      section: "",
    },
  });

  const logicalName = form.watch("logicalName");

  useEffect(() => {
    if (logicalName && modelDialogState.action === Actions.ADD_MODEL) {
      form.setValue("physicalName", slugify(logicalName.toLowerCase(), "_"));
      form.clearErrors("physicalName");
    }
  }, [logicalName]);

  function onSubmit(values: ModelSchemaType) {
    const body = new FormData();
    body.append("logical_name", values.logicalName);
    body.append("physical_name", values.physicalName);
    body.append("description", values.description);
    body.append("section", values.section);
    body.append("action", modelDialogState.action as string);

    fetcher.submit(body, {
      method: "POST",
    });
  }

  const [formState, setFormState] = useState({
    [Actions.ADD_MODEL]: {
      isLoading: false,
    },
    [Actions.EDIT_MODEL]: {
      isLoading: false,
    },
    [Actions.DELETE_MODEL]: {
      isLoading: false,
    },
  });

  useEffect(() => {
    if (fetcher.state === "submitting" || fetcher.state === "loading") {
      setFormState((currentState) => ({
        ...currentState,
        [fetcher.formData?.get("action") as string]: {
          isLoading: true,
        },
      }));
    } else {
      setFormState(() => ({
        [Actions.ADD_MODEL]: {
          isLoading: false,
        },
        [Actions.EDIT_MODEL]: {
          isLoading: false,
        },
        [Actions.DELETE_MODEL]: {
          isLoading: false,
        },
      }));
    }

    const response = fetcher.data as { success: boolean; data: { [key: string]: string } };

    if (response?.data) {
      if (response.success) {
        modelDialogState.setIsOpenAndSectionAndModel(false, undefined, undefined, undefined);
        form.reset();
      } else {
        Object.keys(response.data).forEach((key) => {
          form.setError(key as "logicalName" | "physicalName" | "description" | "section" | "root", {
            message: response.data[key],
          });
        });
      }
    }
  }, [fetcher]);

  return (
    <Dialog
      open={modelDialogState.isOpen}
      onOpenChange={() => {
        modelDialogState.setIsOpenAndSectionAndModel(false, undefined, undefined, undefined);
        form.reset();
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{_getTitle(modelDialogState.action)}</DialogTitle>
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
                    <Input placeholder="Articoli" {...field} />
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
                      <Input className="pr-9" placeholder="articoli" disabled {...field} />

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
                    <Textarea placeholder="Descrizione del modello" className="resize-none" {...field} />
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
                  <FormLabel>Sezione</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger disabled>
                        <SelectValue placeholder="Seleziona una sezione" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {sections.map((section) => (
                        <SelectItem key={section.id} value={section.id.toString()}>
                          {section.logical_name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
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
                    modelDialogState.setIsOpenAndSection(false, undefined, undefined);
                    form.reset();
                  }}
                >
                  Annulla
                </Button>

                {modelDialogState.action === Actions.EDIT_MODEL && (
                  <Button
                    type="button"
                    variant="destructive"
                    onClick={() => {
                      modelDialogState.setIsOpenAndSectionAndModel(false, undefined, undefined, undefined);
                      form.reset();
                    }}
                  >
                    Elimina
                  </Button>
                )}

                <Button type="submit">
                  {formState[modelDialogState.action === Actions.ADD_MODEL ? Actions.ADD_MODEL : Actions.EDIT_MODEL]
                    .isLoading ? (
                    <Spinner />
                  ) : modelDialogState.action === Actions.ADD_MODEL ? (
                    "Aggiungi"
                  ) : (
                    "Salva"
                  )}
                </Button>
              </div>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

const _getTitle = (
  action: Actions.ADD_MODEL | Actions.EDIT_MODEL | Actions.ADD_PAGE | Actions.EDIT_PAGE | undefined,
) => {
  switch (action) {
    case Actions.ADD_MODEL:
      return "Aggiungi un nuovo modello";

    case Actions.EDIT_MODEL:
      return "Modifica un modello";

    case Actions.ADD_PAGE:
      return "Aggiungi una nuova pagina";

    case Actions.EDIT_PAGE:
      return "Modifica una pagina";

    default:
      return "Azione non riconosciuta";
  }
};
