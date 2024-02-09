import { useFetcher } from "@remix-run/react";
import { useEffect, useState } from "react";
import Button from "~/components/core/button";
import Dialog from "~/components/core/dialog";
import Input from "~/components/core/input";
import { Label } from "~/components/core/label";
import TextArea from "~/components/core/textarea";
import InputMessage from "~/components/ui/inputMessage";
import Actions from "~/constants/actions.constants";
import { type ServiceResponse } from "~/interfaces/core.type";
import useMediaStore from "~/store/media.store";

export default function EditMediaDialog() {
  const { editMediaDialogState } = useMediaStore((state) => state);

  const fetcher = useFetcher();

  const [values, setValues] = useState({
    name: "",
    description: "",
  });
  const [errors, setErrors] = useState({
    name: "",
    description: "",
    generic: "",
  });
  const [formState, setFormState] = useState({
    [Actions.EDIT_MEDIA]: {
      isLoading: false,
    },
    [Actions.DELETE_MEDIA]: {
      isLoading: false,
    },
  });

  useEffect(() => {
    setValues({
      name: editMediaDialogState.media?.name || "",
      description: editMediaDialogState.media?.description || "",
    });
  }, [editMediaDialogState.media]);

  useEffect(() => {
    setErrors({
      name: "",
      description: "",
      generic: "",
    });

    if (fetcher.data) {
      const data = fetcher.data as ServiceResponse<unknown>;

      if (data && fetcher.state === "idle") {
        if (data.success) {
          editMediaDialogState.setIsOpenAndMedia(false, undefined);
        } else {
          setErrors({
            ...errors,
            ...(data as any).data,
          });
        }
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
        [Actions.EDIT_MEDIA]: {
          isLoading: false,
        },
        [Actions.DELETE_MEDIA]: {
          isLoading: false,
        },
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetcher]);

  return (
    <Dialog
      title="Modifica il file"
      dialogState={editMediaDialogState}
      onClose={() => {
        editMediaDialogState.setIsOpenAndMedia(false, undefined);
        setValues({
          name: "",
          description: "",
        });
        setErrors({
          name: "",
          description: "",
          generic: "",
        });
      }}
    >
      <fetcher.Form
        method="post"
        encType="multipart/form-data"
        className="flex flex-col space-y-6"
      >
        <input type="hidden" name="id" value={editMediaDialogState.media?.id} />

        <div>
          <Label>File</Label>

          <img
            src={editMediaDialogState.media?.url}
            alt={editMediaDialogState.media?.name}
            className="w-528 h-48 borber border-gray-84 rounded-lg object-contain bg-gray-94"
          />
        </div>

        <div className="flex flex-row space-x-4">
          <div className="w-64">
            <Input
              label="Nome"
              name="name"
              type="text"
              placeholder="Nome del file"
              value={values.name}
              error={errors.name}
              setValue={(value) => setValues({ ...values, name: value })}
            />
          </div>

          <div className="w-64">
            <Input
              label="Identificatore"
              name="resource_name"
              type="text"
              placeholder="Nome del file"
              disabled
              value={editMediaDialogState.media?.resource_name || ""}
              setValue={(value) => setValues({ ...values, name: value })}
            />
          </div>
        </div>

        <div className="flex flex-col space-y-2">
          <TextArea
            name="description"
            label="Descrizione"
            placeholder="Descrizione del campo"
            value={values.description as string}
            setValue={(value) => {
              setValues({
                ...values,
                description: value,
              });
            }}
          />

          <InputMessage
            error={errors.description || errors.generic}
            type="error"
          />
        </div>

        <div className="flex flex-row justify-end space-x-4">
          <Button
            variant="error"
            type="submit"
            name="action"
            value={Actions.DELETE_MEDIA}
            loading={formState[Actions.DELETE_MEDIA].isLoading}
          >
            Elimina
          </Button>

          <Button
            type="submit"
            name="action"
            value={Actions.EDIT_MEDIA}
            loading={formState[Actions.EDIT_MEDIA].isLoading}
          >
            Salva
          </Button>
        </div>
      </fetcher.Form>
    </Dialog>
  );
}
