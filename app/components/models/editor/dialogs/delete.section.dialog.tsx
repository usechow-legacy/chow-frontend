import { useFetcher } from "@remix-run/react";
import { useEffect, useState } from "react";
import Button from "~/components/core/button";
import Dialog from "~/components/core/dialog";
import InputMessage from "~/components/ui/inputMessage";
import Actions from "~/constants/actions.constants";
import type { ServiceResponse } from "~/interfaces/core.type";
import useEditorState from "~/store/editor.store";

export default function DeleteSectionDialog() {
  const fetcher = useFetcher();
  const { deleteSectionDialogState } = useEditorState((state) => state);

  const [errors, setErrors] = useState<{ [key: string]: string } | undefined>(
    undefined
  );

  useEffect(() => {
    if (fetcher && fetcher.data && fetcher.state === "idle") {
      const response = fetcher.data as ServiceResponse<unknown>;

      if (response.success) {
        deleteSectionDialogState.setOpenAndId(false, undefined);
      } else {
        setErrors({ ...response.data! });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetcher]);

  return (
    <Dialog title="Conferma azione" dialogState={deleteSectionDialogState}>
      <fetcher.Form method="POST" className="space-y-4 w-96">
        <input type="hidden" name="id" value={deleteSectionDialogState.id} />

        <div>
          <p>
            Sei sicuro di voler eliminare questa sezione? Tutti i modelli
            all'interno verranno eliminati.
          </p>
        </div>

        {errors && (
          <div>
            <InputMessage error={errors.generic} type="error" />
          </div>
        )}

        <div className="flex flex-row justify-end space-x-4">
          <div>
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                deleteSectionDialogState.setOpenAndId(false, undefined);
              }}
            >
              Annulla
            </Button>
          </div>
          <div>
            <Button
              variant="error"
              type="submit"
              name="action"
              value={Actions.DELETE_SECTION}
              loading={
                fetcher.state === "loading" || fetcher.state === "submitting"
              }
            >
              Elimina
            </Button>
          </div>
        </div>
      </fetcher.Form>
    </Dialog>
  );
}
