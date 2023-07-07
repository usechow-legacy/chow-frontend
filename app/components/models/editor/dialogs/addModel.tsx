import { Form } from "@remix-run/react";
import { useEffect, useState } from "react";
import { HiArrowPath } from "react-icons/hi2";
import slugify from "slugify";
import Button from "~/components/core/button";
import Dialog from "~/components/core/dialog";
import Input from "~/components/core/input";
import TextArea from "~/components/core/textarea";

type Props = {
  url: string;
  section: {
    id: number;
    label: string;
  };
};

export default function AddModelDialog({ url, section }: Props) {
  const [values, setValues] = useState({
    logical_name: "",
    physical_name: "",
    description: "",
    section_id: section.id,
  });

  useEffect(() => {
    setValues({
      ...values,
      physical_name: slugify(values.logical_name.toLowerCase(), "_"),
    });
  }, [values.logical_name]);

  return (
    <Dialog url={url} title="Aggiungi un nuovo modello">
      <Form method="POST" className="space-y-6">
        <input type="hidden" name="action" value="add_model" />

        <div className="space-y-4">
          <div className="flex flex-row space-x-4">
            <div className="w-60">
              <Input
                name="logical_name"
                type="text"
                label="Nome"
                placeholder="Articoli"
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
                placeholder="@articoli"
                disabled
                value={values.physical_name}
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

          <TextArea
            name="description"
            label="Descrizione"
            placeholder="Descrizione del campo"
            value={values.description}
            setValue={(value) => setValues({ ...values, description: value })}
          />

          <Input
            disabled
            name="_section"
            type="text"
            label="Sezione"
            value={section.label}
            setValue={() => {}}
          />
          <input type="hidden" name="section" value={values.section_id} />
        </div>

        <div className="flex flex-row justify-end w-full">
          <Button type="submit">Salva</Button>
        </div>
      </Form>
    </Dialog>
  );
}
