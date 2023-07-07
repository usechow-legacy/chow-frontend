import { Form, useNavigate } from "@remix-run/react";
import { useEffect, useState } from "react";
import { HiArrowPath } from "react-icons/hi2";
import slugify from "slugify";
import Button from "~/components/core/button";
import Dialog from "~/components/core/dialog";
import FileUpload from "~/components/core/fileUpload";
import Input from "~/components/core/input";

type Props = {
  url: string;
};

export default function AddProjectDialog({ url }: Props) {
  const navigate = useNavigate();

  const [values, setValues] = useState({
    logical_name: "",
    physical_name: "",
    logo: undefined,
  });

  useEffect(() => {
    setValues((currentState) => ({
      ...currentState,
      physical_name: slugify(currentState.logical_name.toLowerCase(), "_"),
    }));
  }, [values.logical_name]);

  function closeModal() {
    navigate(url);
  }

  return (
    <Dialog url={url} title="Aggiungi un nuovo progetto">
      <Form method="POST" className="space-y-6" encType="multipart/form-data">
        <input type="hidden" name="action" value="add_project" />

        <div className="space-y-4">
          <div className="flex flex-row space-x-4">
            <div className="w-60">
              <Input
                name="logical_name"
                type="text"
                label="Nome"
                placeholder="ACME project"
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
                placeholder="@acme-project"
                disabled
                value={values.physical_name}
                info="L'identificatore viene generato automaticamente a partire dal nome del progetto. Non può essere modificato in futuro."
                setValue={(value) =>
                  setValues({ ...values, physical_name: value })
                }
                action={
                  <HiArrowPath
                    size={14}
                    className="cursor-pointer"
                    onClick={() => console.log("Slug reloaded")}
                  />
                }
              />

              <input
                type="hidden"
                name="physical_name"
                value={values.physical_name}
              />
            </div>
          </div>

          <FileUpload
            label="Logo"
            name="logo"
            file={values.logo}
            onChange={(event) => {
              setValues({ ...values, logo: (event.target as any).files[0] });
            }}
          />
        </div>

        <div className="flex flex-row justify-end space-x-4">
          <div>
            <Button type="button" variant="secondary" onClick={closeModal}>
              Annulla
            </Button>
          </div>
          <div>
            <Button type="submit">Avanti</Button>
          </div>
        </div>
      </Form>
    </Dialog>
  );
}
