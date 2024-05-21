import { useFetcher } from "@remix-run/react";
import { useEffect, useState } from "react";
import { Paragraph } from "~/components/typography";
import Error from "~/components/typography/Error";
import { Button } from "~/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "~/components/ui/dialog";
import Spinner from "~/components/ui/spinner";
import { useToast } from "~/components/ui/use-toast";
import Actions from "~/constants/actions.constants";
import type { ServiceResponse } from "~/interfaces/core.type";
import useEditorState from "~/store/editor.store";

export default function DeleteSectionDialog() {
  const fetcher = useFetcher();
  const { toast } = useToast();
  const { deleteSectionDialogState } = useEditorState((state) => state);

  const [errors, setErrors] = useState<{ [key: string]: string } | undefined>(undefined);

  useEffect(() => {
    if (fetcher && fetcher.data && fetcher.state === "idle") {
      const response = fetcher.data as ServiceResponse<{ logical_name: string }>;

      if (response.success) {
        toast({
          title: "Section deleted",
          description: response?.data?.logical_name
            ? `Section ${response.data.logical_name} successfully deleted`
            : "Section successfully deleted",
        });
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
          <DialogTitle>Delete section</DialogTitle>
        </DialogHeader>

        <fetcher.Form method="POST">
          <input type="hidden" name="id" value={deleteSectionDialogState.id} />

          <Paragraph>Are you sure to delete this section?</Paragraph>
          {errors?.generic && <Error>{errors.generic}</Error>}

          <DialogFooter className="pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                deleteSectionDialogState.setOpenAndId(false, undefined);
              }}
            >
              Cancel
            </Button>
            <Button variant="destructive" type="submit" name="action" value={Actions.DELETE_SECTION}>
              {fetcher.state === "loading" || fetcher.state === "submitting" ? <Spinner variant="primary" /> : "Delete"}
            </Button>
          </DialogFooter>
        </fetcher.Form>
      </DialogContent>
    </Dialog>
  );
}
