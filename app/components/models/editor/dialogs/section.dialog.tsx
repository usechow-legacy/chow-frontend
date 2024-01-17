import { useFetcher, useNavigate } from "@remix-run/react";
import { useEffect, useState } from "react";
import { HiArrowPath } from "react-icons/hi2";
import slugify from "slugify";
import Button from "~/components/core/button";
import Dialog from "~/components/core/dialog";
import Input from "~/components/core/input";
import InputMessage from "~/components/ui/inputMessage";
import Actions from "~/constants/actions.constants";
import { generateRandomSmallHash } from "~/utils";

type Props = {
  url: string;
  action: Actions;
  type: "models" | "pages";
};

export default function SectionDialog({ url, action, type }: Props) {
  const navigate = useNavigate();
  const fetcher = useFetcher();

  const [error, setError] = useState<string | undefined>(undefined);

  const [values, setValues] = useState({
    logical_name: "",
    physical_name: "",
  });

  useEffect(() => {
    setValues({
      ...values,
      physical_name: slugify(values.logical_name.toLowerCase(), "_"),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [values.logical_name]);

  function closeModal() {
    navigate(url);
  }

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

  return (
    <Dialog title={"Aggiungi una nuova sezione"}>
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

              <input type="hidden" name="section_for" value={type} />

              <input
                type="hidden"
                name="physical_name"
                value={values.physical_name}
              />
            </div>
          </div>

          {error && (
            <div>
              <InputMessage error={error} type="error" />
            </div>
          )}
        </div>

        <div className="flex flex-row justify-end space-x-4">
          <div>
            <Button type="button" variant="secondary" onClick={closeModal}>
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
