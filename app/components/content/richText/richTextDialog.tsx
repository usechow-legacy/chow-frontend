// import { useSearchParams } from "@remix-run/react";
import { useNavigate, useSearchParams } from "@remix-run/react";
import { useState } from "react";
import Button from "~/components/core/button";
import Dialog from "~/components/core/dialog";
import Wysiwyg from "~/components/core/wysiwyg";
import Actions from "~/constants/actions.constants";
import useWysiwygState from "~/store/wyiwyg.store";

export default function RichTextDialog() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [value, setValue] = useState<string | undefined>(undefined);
  const text = useWysiwygState((state) => state.text);
  const setText = useWysiwygState((state) => state.setText);

  return (
    <Dialog title="Testo formattato">
      <div className="flex flex-col space-y-6">
        <Wysiwyg
          value={
            text[searchParams.get("id")!]?.[
              searchParams.get(Actions.OPEN_RICH_TEXT_EDITOR)!
            ]
          }
          setValue={setValue}
        />
        <div className="flex flex-row justify-end space-x-4">
          <Button
            variant="secondary"
            type="button"
            onClick={() => navigate(-1)}
          >
            Annulla
          </Button>

          <Button
            type="button"
            onClick={() => {
              setText(
                searchParams.get("id")!,
                searchParams.get(Actions.OPEN_RICH_TEXT_EDITOR)!,
                value
              );
              navigate(-1);
            }}
          >
            Salva
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
