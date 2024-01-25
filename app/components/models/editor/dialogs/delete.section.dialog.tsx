import { useFetcher, useNavigate } from "@remix-run/react";
import { useEffect, useState } from "react";
import Button from "~/components/core/button";
import Dialog from "~/components/core/dialog";
import InputMessage from "~/components/ui/inputMessage";
import Actions from "~/constants/actions.constants";

type Props = {
  url: string;
  type: "models" | "pages";
  id?: number;
};

export default function DeleteSectionDialog({ url, type, id }: Props) {
  const navigate = useNavigate();
  const fetcher = useFetcher();

  const [error, setError] = useState<string | undefined>(undefined);

  useEffect(() => {
    if ((fetcher.data as any)?.status === 409) {
      setError("Questo identificatore è già in uso, provane un altro.");
    }

    if ((fetcher.data as any)?.data) {
      if ((fetcher.data as any)?.data?.status === 404) {
        setError(
          "La sezione non è stata trovata, potrebbe essere già stata eliminata."
        );
      } else {
        setError("Si è verificato un errore, riprova più tardi.");
      }
    }
  }, [fetcher]);

  function closeModal() {
    navigate(url);
  }

  return (
    <Dialog title={"Conferma azione"}>
      <fetcher.Form method="POST" className="space-y-4 w-96">
        <div className="flex flex-row space-x-4"></div>
        <input type="hidden" name="id" value={id} />
        <input type="hidden" name="section_for" value={type} />

        <div>
          <p>
            Sei sicuro di voler eliminare questa sezione? Tutti i modelli
            all'interno verranno eliminati.
          </p>
        </div>

        {error && (
          <div>
            <InputMessage error={error} type="error" />
          </div>
        )}

        <div className="flex flex-row justify-end space-x-4">
          <div>
            <Button type="button" variant="secondary" onClick={closeModal}>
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
