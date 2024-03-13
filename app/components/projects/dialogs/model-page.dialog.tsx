import { ReloadIcon } from "@radix-ui/react-icons";
import { useFetcher } from "@remix-run/react";
import { useEffect, useState } from "react";
import slugify from "slugify";
import { ComboBox } from "~/components/projects/combobox";
import { Error } from "~/components/typography";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Actions from "~/constants/actions.constants";
import type { ServiceResponse } from "~/interfaces/core.type";
import type { ModelType } from "~/interfaces/models/model.type";
import type { SectionType } from "~/interfaces/models/section.type";
import useEditorState from "~/store/editor.store";
import useModelsState from "~/store/models.store";
import { generateRandomSmallHash } from "~/utils";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "~/components/ui/dialog";
import Spinner from "~/components/core/spinner";

type Props = {
  sections: Array<SectionType>;
  modelId?: number;
};

export default function ModelPageDialog({ sections, modelId }: Props) {
  const fetcher = useFetcher();
  const models = useModelsState((state) => state.models);
  const { modelDialogState } = useEditorState((state) => state);

  const [values, setValues] = useState({
    logical_name: "",
    physical_name: "",
    description: "",
    section: "",
  });
  const [currentModel, setCurrentModel] = useState<ModelType | undefined>(undefined);

  useEffect(() => {
    setValues({
      logical_name: modelDialogState.model?.logical_name || "",
      physical_name: modelDialogState.model?.physical_name || "",
      description: modelDialogState.model?.description || "",
      section: sections.find((section) => section.id === modelDialogState.model?.section_id)?.physical_name || "",
    });
  }, [modelDialogState.model]);

  const [errors, setErrors] = useState({
    logicalName: "",
    description: "",
    section: "",
    generic: "",
  });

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
    console.log(modelDialogState.model);
  }, [modelDialogState]);

  useEffect(() => {
    if (modelDialogState.action === Actions.ADD_MODEL) {
      setValues({
        ...values,
        physical_name: slugify(values.logical_name.toLowerCase(), "_"),
      });
    }
  }, [values.logical_name]);

  useEffect(() => {
    setErrors({
      logicalName: "",
      description: "",
      section: "",
      generic: "",
    });
  }, [values]);

  useEffect(() => {
    setCurrentModel(models.find((model) => model.id === modelId));
  }, [modelId, models]);

  useEffect(() => {
    if (currentModel && !fetcher.data) {
      setValues((currentState) => ({
        ...currentState,
        logical_name: currentModel.logical_name,
        physical_name: currentModel.physical_name,
        description: currentModel.description,
      }));
    }
  }, [currentModel]);

  useEffect(() => {
    setErrors({
      logicalName: "",
      description: "",
      section: "",
      generic: "",
    });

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

    if (fetcher.data && fetcher.state === "idle") {
      const data = fetcher.data as ServiceResponse<undefined | unknown>;

      if (data.success) {
        modelDialogState.setIsOpenAndSectionAndModel(false, undefined, undefined, undefined);
        setValues({
          logical_name: "",
          physical_name: "",
          description: "",
          section: "",
        });
        setErrors({
          logicalName: "",
          description: "",
          section: "",
          generic: "",
        });
      } else {
        setErrors({
          ...errors,
          ...(data as { data: { [key: string]: unknown } }).data,
        });
      }
    }
  }, [fetcher]);

  return (
    <Dialog
      open={modelDialogState.isOpen}
      onOpenChange={() => {
        modelDialogState.setIsOpenAndSection(false, undefined, undefined);
        setValues({
          logical_name: "",
          physical_name: "",
          description: "",
          section: "",
        });
        setErrors({
          logicalName: "",
          description: "",
          section: "",
          generic: "",
        });
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{_getTitle(modelDialogState.action)}</DialogTitle>
        </DialogHeader>

        <fetcher.Form method="POST">
          <input type="hidden" name="physical_name" value={values.physical_name} />
          <input
            type="hidden"
            name="section"
            value={sections.find((section) => section.physical_name === values.section)?.id}
          />

          <div className="flex flex-col space-y-4">
            <div>
              <div className="flex flex-row space-x-4">
                <div className="grid w-full max-w-sm items-center gap-1.5">
                  <Label htmlFor="logical_name">Nome</Label>

                  <Input
                    name="logical_name"
                    type="text"
                    placeholder="Articoli"
                    value={values.logical_name}
                    onChange={(event) => setValues({ ...values, logical_name: event.target.value })}
                  />
                </div>

                <div className="grid w-full max-w-sm items-center gap-1.5">
                  <Label htmlFor="physical_name">Identificatore</Label>

                  <div className="relative w-full">
                    <Input
                      className="pr-9"
                      name="physical_name_generator"
                      type="text"
                      placeholder="@articoli"
                      disabled
                      value={values.physical_name}
                      onChange={(event) => setValues({ ...values, physical_name: event.target.value })}
                    />

                    <ReloadIcon
                      className="absolute right-0 top-0 m-2.5 h-4 w-4 text-muted-foreground cursor-pointer"
                      onClick={() => {
                        if (values.logical_name === "") return;
                        setValues({
                          ...values,
                          physical_name: slugify(
                            `${values.logical_name.toLowerCase()}_${generateRandomSmallHash()}`,
                            "_",
                          ),
                        });
                      }}
                    />
                  </div>
                </div>
              </div>

              {errors.logicalName && <Error>{errors.logicalName}</Error>}
            </div>

            <div>
              <div className="flex flex-col space-y-2">
                <Label htmlFor="description">Descrizione</Label>

                <Textarea
                  name="description"
                  placeholder="Descrizione del campo"
                  value={values.description}
                  onChange={(event) => setValues({ ...values, description: event.target.value })}
                />
              </div>
              {errors.description && <Error>{errors.description}</Error>}
            </div>

            <div>
              <div className="flex flex-col space-y-2">
                <Label htmlFor="section">Sezione</Label>

                <ComboBox
                  data={sections.map((section) => ({ value: section.physical_name, label: section.logical_name }))}
                  value={values.section}
                  setValue={(value) => setValues({ ...values, section: value })}
                />
              </div>
              {errors.section && <Error>{errors.section}</Error>}
            </div>
          </div>

          {errors.generic && (
            <div className="mt-2">
              <Error>{errors.generic}</Error>
            </div>
          )}

          <DialogFooter>
            <div className="flex flex-row justify-end w-full mt-6 space-x-4">
              {modelDialogState.action === Actions.EDIT_MODEL && (
                <>
                  <input type="hidden" name="model" value={modelDialogState.model?.physical_name} />
                  <Button type="submit" variant="destructive" name="action" value={Actions.DELETE_MODEL}>
                    {formState[Actions.DELETE_MODEL].isLoading ? <Spinner variant="primary" /> : "Elimina"}
                  </Button>
                </>
              )}

              <Button
                type="button"
                variant="secondary"
                onClick={() => modelDialogState.setIsOpenAndSection(false, undefined, undefined)}
              >
                Annulla
              </Button>

              <Button type="submit" name="action" value={modelDialogState.action}>
                {formState[Actions.ADD_MODEL].isLoading || formState[Actions.EDIT_MODEL].isLoading ? (
                  <Spinner variant="primary" />
                ) : modelDialogState.action === Actions.ADD_MODEL || Actions.ADD_PAGE ? (
                  "Aggiungi"
                ) : (
                  "Modifica"
                )}
              </Button>
            </div>
          </DialogFooter>
        </fetcher.Form>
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
