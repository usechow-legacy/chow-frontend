import { useFetcher } from "@remix-run/react";
import { useEffect, useState } from "react";
import { Paragraph } from "~/components/typography";
import Error from "~/components/typography/Error";
import { Button } from "~/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "~/components/ui/dialog";
import Spinner from "~/components/ui/spinner";
import Actions from "~/constants/actions.constants";
import type { ServiceResponse } from "~/interfaces/core.type";
import useEditorState from "~/store/editor.store";

export default function DeleteSectionDialog() {
  const fetcher = useFetcher();
  const { deleteSectionDialogState } = useEditorState((state) => state);

  const [errors, setErrors] = useState<{ [key: string]: string } | undefined>(undefined);

  useEffect(() => {
    if (fetcher && fetcher.data && fetcher.state === "idle") {
      const response = fetcher.data as ServiceResponse<unknown>;

      if (response.success) {
        deleteSectionDialogState.setOpenAndId(false, undefined);
      } else {
        setErrors({ ...response.data! });
      }
    }
  }, [fetcher]);

  return (
    <Dialog
      open={deleteSectionDialogState.isOpen}
      onOpenChange={() => deleteSectionDialogState.setOpenAndId(false, undefined)}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Elimina sezione</DialogTitle>
        </DialogHeader>

        <fetcher.Form method="POST">
          <input type="hidden" name="id" value={deleteSectionDialogState.id} />

          <Paragraph>Sei sicuro di voler eliminare questa sezione?</Paragraph>
          {errors?.generic && <Error>{errors.generic}</Error>}

          <DialogFooter className="pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                deleteSectionDialogState.setOpenAndId(false, undefined);
              }}
            >
              Annulla
            </Button>
            <Button variant="destructive" type="submit" name="action" value={Actions.DELETE_SECTION}>
              {fetcher.state === "loading" || fetcher.state === "submitting" ? (
                <Spinner variant="primary" />
              ) : (
                "Elimina"
              )}
            </Button>
          </DialogFooter>
        </fetcher.Form>
      </DialogContent>
    </Dialog>
  );
}
