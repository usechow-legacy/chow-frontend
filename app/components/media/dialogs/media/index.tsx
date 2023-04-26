import { useFetcher } from "@remix-run/react";
import { useState } from "react";
import { HiOutlinePhoto } from "react-icons/hi2";
import Button from "~/components/core/button";
import Dialog from "~/components/core/dialog";
import Input from "~/components/core/input";
import TextArea from "~/components/core/textarea";
import type { ServiceResponse } from "~/interfaces/core.type";

type Props = {
  url: string;
};

export default function AddMediaDialog({ url }: Props) {
  const fetcher = useFetcher<ServiceResponse<{ [key: string]: string }>>();
  const [values, setValues] = useState({ name: "", path: "", description: "" });

  return (
    <Dialog url={url} title="I tuoi files">
      <fetcher.Form method="post" className="space-y-6">
        <div className="flex flex-col items-center justify-center w-full mt-4 border rounded-lg aspect-video border-gray-84">
          <HiOutlinePhoto className="text-gray-40" size={32} />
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
