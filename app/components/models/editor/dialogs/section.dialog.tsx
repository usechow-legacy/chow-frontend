import { ReloadIcon } from "@radix-ui/react-icons";
import { useFetcher } from "@remix-run/react";
import { useEffect, useState } from "react";
import slugify from "slugify";
import { Error } from "~/components/typography";
import { Button } from "~/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import Actions from "~/constants/actions.constants";
import { ServiceResponse } from "~/interfaces/core.type";
import useEditorState from "~/store/editor.store";
import { generateRandomSmallHash } from "~/utils";
import Spinner from "~/components/ui/spinner";

type Props = {
  value?: string;
  setValue?: (value: string) => void;
};

export default function SectionDialog({ value, setValue }: Props) {
  const fetcher = useFetcher();
  const { sectionDialogState } = useEditorState((state) => state);

  const [errors, setErrors] = useState<{ [key: string]: string } | undefined>();

  const [values, setValues] = useState({
    logical_name: value || "",
    physical_name: "",
  });

  useEffect(() => {
    if (value) {
      setValues({
        logical_name: value || "",
        physical_name: slugify(values.logical_name.toLowerCase(), "_"),
      });
    }
  }, [value]);

  useEffect(() => {
    setValues({
      ...values,
      physical_name: slugify(values.logical_name.toLowerCase(), "_"),
    });
    setErrors(undefined);
  }, [values.logical_name]);

  useEffect(() => {
    if (fetcher && fetcher.data && fetcher.state === "idle") {
      const response = fetcher.data as ServiceResponse<{ physical_name: string }>;

      if (response.success) {
        if (setValue) {
          setValue(response.data.physical_name);
        }
        sectionDialogState.setOpenAndType(false, "");
      } else {
        setErrors({ ...response.data! });
      }
    }
  }, [fetcher]);

  return (
    <Dialog open={sectionDialogState.isOpen} onOpenChange={(value) => sectionDialogState.setIsOpen(value)}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Aggiungi una nuova sezione</DialogTitle>
        </DialogHeader>

        <fetcher.Form method="POST">
          <input type="hidden" name="section_for" value={sectionDialogState.type} />
          <input type="hidden" name="physical_name" value={values.physical_name} />

          <div className="flex flex-col space-y-4">
            <div className="grid items-center gap-1.5">
              <Label htmlFor="logical_name">Nome</Label>

              <div className="flex flex-col space-y-1">
                <Input
                  name="logical_name"
                  type="text"
                  placeholder="Blog"
                  value={values.logical_name}
                  onChange={(event) => setValues({ ...values, logical_name: event.target.value })}
                />

                {errors?.logicalName && <Error>{errors?.logicalName}</Error>}
              </div>
            </div>

            <div className="grid items-center gap-1.5">
              <Label htmlFor="physical_name">Identificatore</Label>

              <div className="relative">
                <Input
                  className="pr-9"
                  name="physical_name_generator"
                  type="text"
                  placeholder="blog"
                  disabled
                  value={`${values.physical_name}`}
                  onChange={(event) => setValues({ ...values, physical_name: event.target.value })}
                />

                <ReloadIcon
                  className="absolute right-0 top-0 m-2.5 h-3 w-3 text-muted-foreground cursor-pointer"
                  onClick={() => {
                    if (values.logical_name === "") return;
                    setValues({
                      ...values,
                      physical_name: slugify(`${values.logical_name.toLowerCase()}_${generateRandomSmallHash()}`, "_"),
                    });
                  }}
                />
              </div>
            </div>
          </div>

          <DialogFooter className="mt-4">
            <div className="flex flex-row justify-end space-x-4">
              <Button type="button" variant="secondary" onClick={() => sectionDialogState.setOpenAndType(false, "")}>
                Annulla
              </Button>

              <Button name="action" value={Actions.ADD_SECTION} type="submit">
                {fetcher.state === "loading" || fetcher.state === "submitting" ? <Spinner /> : "Aggiungi"}
              </Button>
            </div>
          </DialogFooter>
        </fetcher.Form>
      </DialogContent>
    </Dialog>
  );
}
