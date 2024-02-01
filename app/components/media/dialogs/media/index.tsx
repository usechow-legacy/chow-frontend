import { useFetcher } from "@remix-run/react";
import { filesize } from "filesize";
import { useEffect, useState } from "react";
import { HiXMark } from "react-icons/hi2";
import Button from "~/components/core/button";
import Dialog from "~/components/core/dialog";
import InputMessage from "~/components/ui/inputMessage";
import Actions from "~/constants/actions.constants";
import type { ServiceResponse } from "~/interfaces/core.type";
import useMediaStore from "~/store/media.store";

type Props = {
  action: Actions;
};

export default function AddMediaDialog({ action }: Props) {
  const { mediaDialogState } = useMediaStore((state) => state);

  const fetcher = useFetcher<ServiceResponse<{ [key: string]: string }>>();
  const [files, setFiles] = useState<Array<File>>();

  const [errors, setErrors] = useState({
    generic: "",
  });

  const [formState, setFormState] = useState({
    [Actions.ADD_MEDIA]: {
      isLoading: false,
    },
    [Actions.DELETE_MEDIA]: {
      isLoading: false,
    },
  });

  useEffect(() => {
    if (fetcher.data) {
      if (fetcher.data.success) {
        mediaDialogState.setIsOpen(false);
        setFiles([]);
      } else {
        setErrors((currentState) => ({
          ...currentState,
          ...fetcher.data?.data,
        }));
      }
    }

    if (fetcher.state === "submitting") {
      setFormState((currentState) => ({
        ...currentState,
        [fetcher.formData?.get("action") as string]: {
          isLoading: true,
        },
      }));
    } else {
      setFormState((currentState) => ({
        ...currentState,
        [Actions.ADD_MEDIA]: {
          isLoading: false,
        },
        [Actions.DELETE_MEDIA]: {
          isLoading: false,
        },
      }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetcher]);

  return (
    <Dialog
      title="I tuoi files"
      dialogState={mediaDialogState}
      onClose={() => {
        mediaDialogState.setIsOpen(false);
        setFiles([]);
      }}
    >
      <fetcher.Form
        method="post"
        encType="multipart/form-data"
        className="space-y-6"
      >
        <input type="hidden" name="action" value={action} />
        <input type="hidden" name="name" value={files ? files[0]?.name : ""} />

        <div>
          <div className="relative flex flex-col items-center justify-center mt-4 border rounded-lg border-black border-dashed h-48 w-512">
            <div className="flex flex-col items-center justify-center space-y-2">
              <input
                name="file"
                id="file"
                type="file"
                className="absolute inset-0 opacity-0 cursor-pointer"
                onChange={(e) => {
                  setFiles(e.target.files ? Array.from(e.target.files) : []);
                }}
              />

              <div className="flex flex-col items-center justify-center space-y-1">
                <p className="text-black text-opacity-70">
                  <span className="text-black underline">
                    Clicca qui per caricare un file
                  </span>{" "}
                  oppure trascinane uno
                </p>

                <p className="text-black text-opacity-70 text-sm">
                  Massima dimensione del file 50 MB
                </p>
              </div>
            </div>
          </div>
        </div>

        {files && (
          <div className="space-y-4">
            {Array.from(files).map((file) => (
              <div
                key={file.name}
                className="w-full border border-gray-84 p-4 rounded-lg flex flex-col space-y-4"
              >
                <div className="flex flex-row space-x-2 justify-between w-full">
                  <div>
                    <p className="text-black text-opacity-70 text-sm font-medium">
                      {file.name}
                    </p>

                    <p className="text-xs text-black text-opacity-70">
                      {filesize(file.size)}
                    </p>
                  </div>

                  <HiXMark
                    size={16}
                    className="cursor-pointer stroke-1"
                    onClick={() => {
                      setFiles((currentState) =>
                        currentState?.filter((f) => f.name !== file.name)
                      );
                    }}
                  />
                </div>

                {/* <div className="h-1.5 rounded-lg w-full bg-black"></div> */}
              </div>
            ))}
          </div>
        )}

        <InputMessage error={errors.generic} type="error" />

        <div className="flex flex-row justify-end space-x-4">
          <Button
            variant="secondary"
            type="button"
            onClick={() => {
              mediaDialogState.setIsOpen(false);
              setFiles([]);
            }}
          >
            Annulla
          </Button>

          <Button
            type="submit"
            loading={formState[Actions.ADD_MEDIA].isLoading}
          >
            Carica file
          </Button>
        </div>
      </fetcher.Form>
    </Dialog>
  );
}
