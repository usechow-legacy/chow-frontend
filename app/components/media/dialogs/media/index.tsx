import { useFetcher } from "@remix-run/react";
import { useEffect, useState } from "react";
import { HiOutlinePhoto } from "react-icons/hi2";
import Button from "~/components/core/button";
import Dialog from "~/components/core/dialog";
import Input from "~/components/core/input";
import TextArea from "~/components/core/textarea";
import type Actions from "~/constants/actions.constants";
import type { ServiceResponse } from "~/interfaces/core.type";

type Props = {
  url: string;
  action: Actions;
};

export default function AddMediaDialog({ url, action }: Props) {
  const fetcher = useFetcher<ServiceResponse<{ [key: string]: string }>>();
  const [uploadedFile, setUploadedFile] = useState<File | undefined>(undefined);
  const [values, setValues] = useState<{
    file: string;
    name: string;
    path: string;
    description: string;
  }>({
    file: "",
    name: "",
    path: "",
    description: "",
  });

  useEffect(() => {
    if (uploadedFile) {
      setValues((currentState) => ({
        ...currentState,
        name: uploadedFile.name,
        path: uploadedFile.name,
        file: URL.createObjectURL(uploadedFile),
      }));
    }
  }, [uploadedFile]);

  return (
    <Dialog url={url} title="I tuoi files">
      <fetcher.Form
        method="post"
        encType="multipart/form-data"
        className="space-y-6"
      >
        <input type="hidden" name="action" value={action} />

        <div className="relative flex flex-col items-center justify-center w-full mt-4 border rounded-lg aspect-video border-gray-84">
          <img
            src={values.file}
            alt="Uploaded file"
            className={values.file ? "w-auto visible" : "hidden"}
          />
          <div className={values.file && "hidden"}>
            <input
              name="file"
              id="file"
              type="file"
              // value={uploadedFile}
              className="absolute inset-0 opacity-0 cursor-pointer"
              onChange={(e) => {
                setUploadedFile(e.target.files?.[0]);
              }}
            />
            <HiOutlinePhoto className="text-gray-40" size={32} />
          </div>
        </div>

        <div className="flex flex-row space-x-4">
          <div className="w-60">
            <Input
              name="name"
              type="text"
              label="Nome"
              placeholder="Nome"
              value={values.name}
              setValue={(value) => setValues({ ...values, name: value })}
            />
          </div>

          <div className="w-60">
            <Input
              name="path"
              type="text"
              label="Identificatore"
              placeholder="@titolo"
              disabled
              value={values.path}
              setValue={(value) => setValues({ ...values, path: value })}
            />
          </div>
        </div>

        <TextArea
          name="description"
          label="Descrizione"
          placeholder="Descrizione del file"
          value={values.description}
          setValue={(value) => setValues({ ...values, description: value })}
        />

        <div className="flex flex-row justify-end space-x-4">
          <Button variant="secondary" type="button">
            Elimina
          </Button>

          <Button type="submit">Seleziona</Button>
        </div>
      </fetcher.Form>
    </Dialog>
  );
}
