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
import { Label } from "~/components/ui/label";
import { Textarea } from "~/components/ui/textarea";
import { generateRandomSmallHash } from "~/utils";
import { Error } from "~/components/typography";
import { Separator } from "~/components/ui/separator";

type Props = {
  currentModel: ModelType;
  models: Array<ModelType>;
  type: "pages" | "models";
};

export default function FieldDialog({ currentModel, models, type }: Props) {
  const { fieldEditor, selectFieldType } = useEditorState((state) => state);
  const fetcher = useFetcher<ServiceResponse<{ [key: string]: string }>>();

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
    const data = fetcher.data as ServiceResponse<{ data: unknown }>;

    if (data && fetcher.state === "idle") {
      if (data.success) {
        fieldEditor.setIsOpen(false);
        selectFieldType.setIsOpen(false);
        fieldEditor.setValues({});
        fieldEditor.setErrors({});
        selectFieldType.setSelected(0);
      } else {
        fieldEditor.setErrors({
          ...fieldEditor.errors,
          ...(data as any).data,
        });
      }
    }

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
  }, [fetcher]);

  useEffect(() => {
    fieldEditor.setErrors({});
  }, [fieldEditor.values]);

  return (
    <Dialog
      open={fieldEditor.isOpen}
      onOpenChange={() => {
        fieldEditor.setIsOpen(false);
        fieldEditor.setErrors({});
        fieldEditor.setValues({});
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Aggiungi un campo</DialogTitle>
          <DialogDescription>Inserisci le informazioni per inserire un nuovo campo</DialogDescription>
        </DialogHeader>

        <fetcher.Form method="POST">
          <input type="hidden" name="field_type" value={selectFieldType.selected} />
          <input type="hidden" name="model" value={currentModel.physical_name} />
          <input type="hidden" name="model_id" value={currentModel.id} />
          <input type="hidden" name="data_type" value={type} />
          <input type="hidden" name="field" value={fieldEditor.currentField?.physical_name} />

          <div className="space-y-4">
            <div>
              <div className="flex flex-row space-x-2">
                <div className="grid items-center w-full max-w-sm gap-2">
                  <Label htmlFor="logical_name">Nome</Label>

                  <Input
                    name="logical_name"
                    type="text"
                    placeholder="Titolo"
                    value={fieldEditor.values.logical_name as string}
                    onChange={(event) =>
                      fieldEditor.setValues({
                        ...fieldEditor.values,
                        logical_name: event.target.value,
                        physical_name: slugify(event.target.value?.toLowerCase(), "_"),
                      })
                    }
                  />
                </div>

                <div className="grid items-center w-full max-w-sm gap-2">
                  <Label htmlFor="physical_name">Identificatore</Label>

                  <div className="relative">
                    <Input
                      className="pr-9"
                      name="physical_name_generator"
                      type="text"
                      placeholder="@titolo"
                      disabled
                      value={fieldEditor.values.physical_name as string}
                      onChange={(event) =>
                        fieldEditor.setValues({
                          ...fieldEditor.values,
                          physical_name: event.target.value,
                        })
                      }
                    />

                    <ReloadIcon
                      className="absolute right-0 top-0 m-2.5 h-4 w-4 text-muted-foreground cursor-pointer"
                      onClick={() => {
                        if (fieldEditor.values.logical_name === "") return;
                        fieldEditor.setValues({
                          ...fieldEditor.values,
                          physical_name: slugify(
                            `${(fieldEditor.values.logical_name as string).toLowerCase()}_${generateRandomSmallHash()}`,
                            "_",
                          ),
                        });
                      }}
                    />
                  </div>
                </div>
              </div>

              {fieldEditor.errors.logical_name && <Error>{fieldEditor.errors.logical_name}</Error>}
            </div>

            <div className="grid items-center w-full gap-2">
              <Label htmlFor="description">Descrizione</Label>

              <Textarea
                name="description"
                placeholder="Descrizione del campo"
                value={fieldEditor.values.description as string}
                onChange={(event) => {
                  fieldEditor.setValues({
                    ...fieldEditor.values,
                    description: event.target.value,
                  });
                }}
              />

              {fieldEditor.errors.description && <Error>{fieldEditor.errors.description}</Error>}
            </div>

            <AdvancedOptions
              type={selectFieldType.selected}
              models={models}
              field={fieldEditor.currentField}
              errors={fieldEditor.errors}
              disabled={fieldEditor.action === Actions.EDIT_FIELD}
            />

            <Error>{fieldEditor.errors.generic}</Error>
          </div>

          <DialogFooter>
            {fieldEditor.action === Actions.ADD_FIELD ? (
              <div>
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => {
                    fieldEditor.setIsOpen(false);
                    fieldEditor.setErrors({});
                    fieldEditor.setValues({});
                  }}
                >
                  Indietro
                </Button>
              </div>
            ) : (
              <Button variant="destructive" type="submit" name="action" value={Actions.DELETE_FIELD}>
                {formState[Actions.DELETE_FIELD].isLoading ? <Spinner /> : "Elimina"}
              </Button>
            )}

            <Button type="submit" name="action" value={fieldEditor.action}>
              {formState[Actions.DELETE_FIELD].isLoading ? <Spinner /> : "Salva"}
            </Button>
          </DialogFooter>
        </fetcher.Form>
      </DialogContent>
    </Dialog>
  );
}
