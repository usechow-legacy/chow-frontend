import { useEffect, useState } from "react";
import { useFetcher } from "@remix-run/react";
import slugify from "slugify";
import { ReloadIcon } from "@radix-ui/react-icons";
import Actions from "~/constants/actions.constants";
import type { ServiceResponse } from "~/interfaces/core.type";
import type { ModelType } from "~/interfaces/models/model.type";
import AdvancedOptions from "./advancedOptions";
import useEditorState from "~/store/editor.store";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "~/components/ui/dialog";
import { Button } from "~/components/ui/button";
import Spinner from "~/components/ui/spinner";
import { Input } from "~/components/ui/input";
import { Textarea } from "~/components/ui/textarea";
import { generateRandomSmallHash } from "~/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "~/components/ui/form";
import { FieldSchemaType, fieldSchema } from "~/schemas/field.schema";

type Props = {
  models: Array<ModelType>;
};

export default function FieldDialog({ models }: Props) {
  const { fieldEditor, selectFieldType } = useEditorState((state) => state);
  const fetcher = useFetcher<ServiceResponse<{ [key: string]: string }>>();

  const form = useForm<FieldSchemaType>({
    resolver: zodResolver(fieldSchema),
    defaultValues: {
      fieldType: selectFieldType.selected,
      logicalName: "",
      physicalName: "",
      description: "",
      placeholder: "",
      decimalNumber: false,
      multipleValues: false,
      relationModel: "",
      relationLabel: "",
      relationType: false,
    },
  });

  const logicalName = form.watch("logicalName");
  useEffect(() => {
    if (logicalName) {
      form.setValue("physicalName", slugify(logicalName.toLowerCase(), "_"));
      form.clearErrors("physicalName");
    }
  }, [logicalName]);

  function onSubmit(values: FieldSchemaType) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    console.log(values);
  }

  useEffect(() => {
    form.setValue("fieldType", selectFieldType.selected);
  }, [selectFieldType.selected]);

  const [formState, setFormState] = useState({
    [Actions.ADD_FIELD]: {
      isLoading: false,
    },
    [Actions.EDIT_FIELD]: {
      isLoading: false,
    },
    [Actions.DELETE_FIELD]: {
      isLoading: false,
    },
  });

  useEffect(() => {
    fieldEditor.setErrors({
      generic: "",
      logicalName: "",
      physicalName: "",
      description: "",
      placeholder: "",
    });

    if (fetcher.state === "submitting" || fetcher.state === "loading") {
      setFormState((currentState) => ({
        ...currentState,
        [fetcher.formData?.get("action") as string]: {
          isLoading: true,
        },
      }));
    } else {
      setFormState({
        [Actions.ADD_FIELD]: {
          isLoading: false,
        },
        [Actions.EDIT_FIELD]: {
          isLoading: false,
        },
        [Actions.DELETE_FIELD]: {
          isLoading: false,
        },
      });
    }

    if (fetcher && fetcher.data && fetcher.state === "idle") {
      const response = fetcher.data as ServiceResponse<{ [key: string]: string }>;

      if (response.success) {
        fieldEditor.setIsOpen(false);
        selectFieldType.setIsOpen(false);
        form.reset();
      } else {
        Object.keys(response.data).forEach((key) => {
          form.setError(key as "logicalName" | "physicalName" | "root", {
            message: response.data[key],
          });
        });
      }
    }
  }, [fetcher]);

  useEffect(() => {
    fieldEditor.setErrors({});
  }, [fieldEditor.values]);

  return (
    <Dialog
      open={fieldEditor.isOpen}
      onOpenChange={() => {
        fieldEditor.setIsOpen(false);
        form.reset();
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Aggiungi un campo</DialogTitle>
          <DialogDescription>Inserisci le informazioni per inserire un nuovo campo</DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <div className="flex flex-row space-x-2">
                <FormField
                  control={form.control}
                  name="logicalName"
                  render={({ field }) => (
                    <FormItem className="w-full">
                      <FormLabel>Nome</FormLabel>
                      <FormControl>
                        <Input placeholder="Blog" {...field} />
                      </FormControl>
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
                    </FormItem>
                  )}
                />
              </div>

              <FormDescription className="mt-2">
                L&apos;identificatore del progetto, viene generato in automatico
              </FormDescription>
              <FormMessage className="mt-2">
                {form.formState.errors.logicalName?.message || form.formState.errors.physicalName?.message}
              </FormMessage>
            </div>

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Descrizione</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Descrizione del campo" className="resize-none" {...field} />
                  </FormControl>

                  {fieldEditor.action === Actions.ADD_FIELD ? (
                    <FormMessage />
                  ) : (
                    <FormMessage>{form.formState.errors.root?.message}</FormMessage>
                  )}
                </FormItem>
              )}
            />

            <AdvancedOptions
              form={form}
              type={selectFieldType.selected}
              models={models}
              disabled={fieldEditor.action === Actions.EDIT_FIELD}
            />

            <DialogFooter className="mt-4">
              <div className="flex flex-row justify-end space-x-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    fieldEditor.setIsOpen(false);
                    form.reset();
                  }}
                >
                  Indietro
                </Button>

                <Button type="submit">{formState[Actions.ADD_FIELD].isLoading ? <Spinner /> : "Aggiungi"}</Button>
              </div>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
