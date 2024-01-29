import { useFetcher } from "@remix-run/react";
import { useEffect, useState } from "react";
import { HiArrowPath } from "react-icons/hi2";
import slugify from "slugify";
import Button from "~/components/core/button";
import Dialog from "~/components/core/dialog";
import Input from "~/components/core/input";
import InputMessage from "~/components/ui/inputMessage";
import Actions from "~/constants/actions.constants";
import { ServiceResponse } from "~/interfaces/core.type";
import useEditorState from "~/store/editor.store";
import { generateRandomSmallHash } from "~/utils";

export default function SectionDialog() {
  const fetcher = useFetcher();
  const { sectionDialogState } = useEditorState((state) => state);

  const [errors, setErrors] = useState<{ [key: string]: string } | undefined>();

  const [values, setValues] = useState({
    logical_name: "",
    physical_name: "",
  });

  useEffect(() => {
    setValues({
      ...values,
      physical_name: slugify(values.logical_name.toLowerCase(), "_"),
    });
    setErrors(undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [values.logical_name]);

  useEffect(() => {
    if (fetcher && fetcher.data && fetcher.state === "idle") {
      const response = fetcher.data as ServiceResponse<unknown>;

      if (response.success) {
        sectionDialogState.setOpenAndType(false, "");
      } else {
        setErrors({ ...response.data! });
      }
    }
  }, [fetcher]);

  return (
    <Dialog title="Aggiungi una nuova sezione" dialogState={sectionDialogState}>
      <fetcher.Form method="POST" className="space-y-6">
        <div className="flex flex-col space-y-2 mt-4">
          <div className="flex flex-row space-x-4">
            <div className="w-60">
              <Input
                name="logical_name"
                type="text"
                label="Nome"
                placeholder="Blog"
                value={values.logical_name}
                setValue={(value) =>
                  setValues({ ...values, logical_name: value })
                }
              />
            </div>
            <div className="w-60">
              <Input
                name="physical_name_generator"
                type="text"
                label="Identificatore"
                placeholder="@blog"
                disabled
                value={values.physical_name}
                setValue={(value) =>
                  setValues({ ...values, physical_name: value })
                }
                action={
                  <HiArrowPath
                    size={14}
                    className="cursor-pointer text-black"
                    onClick={() => {
                      if (values.logical_name === "") return;
                      if (errors) setErrors(undefined);
                      setValues({
                        ...values,
                        physical_name: slugify(
                          `${values.logical_name.toLowerCase()}_${generateRandomSmallHash()}`,
                          "_"
                        ),
                      });
                    }}
                  />
                }
              />

              <input
                type="hidden"
                name="section_for"
                value={sectionDialogState.type}
              />

              <input
                type="hidden"
                name="physical_name"
                value={values.physical_name}
              />
            </div>
          </div>

          {errors?.logicalName && (
            <div>
              <InputMessage error={errors?.logicalName} type="error" />
            </div>
          )}
        </div>

        <div className="flex flex-row justify-end space-x-4">
          <div>
            <Button
              type="button"
              variant="secondary"
              onClick={() => sectionDialogState.setOpenAndType(false, "")}
            >
              Annulla
            </Button>
          </div>
          <div>
            <Button
              name="action"
              value={Actions.ADD_SECTION}
              loading={
                fetcher.state === "loading" || fetcher.state === "submitting"
              }
              type="submit"
            >
              Salva
            </Button>
          </div>
        </div>
      </fetcher.Form>
    </Dialog>
  );
}
