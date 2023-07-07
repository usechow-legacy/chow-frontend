import { Form, useNavigate } from "@remix-run/react";
import { useEffect, useState } from "react";
import { HiArrowPath } from "react-icons/hi2";
import slugify from "slugify";
import Button from "~/components/core/button";
import Dialog from "~/components/core/dialog";
import Input from "~/components/core/input";
import Actions from "~/constants/actions.constants";

type Props = {
  url: string;
  type: "models" | "pages";
};

export default function AddSectionDialog({ url, type }: Props) {
  const navigate = useNavigate();

  const [values, setValues] = useState({
    logical_name: "",
    physical_name: "",
  });

  useEffect(() => {
    setValues({
      ...values,
      physical_name: slugify(values.logical_name.toLowerCase(), "_"),
    });
  }, [values.logical_name]);

  function closeModal() {
    navigate(url);
  }

  return (
    <Dialog url={url} title="Aggiungi una nuova sezione">
      <Form method="POST" className="space-y-6">
        <input type="hidden" name="action" value={Actions.ADD_SECTION} />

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
                  className="cursor-pointer"
                  onClick={() => console.log("Slug reloaded")}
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

        <div className="flex flex-row justify-end space-x-4">
          <div>
            <Button type="button" variant="secondary" onClick={closeModal}>
              Annulla
            </Button>
          </div>
          <div>
            <Button type="submit">Salva</Button>
          </div>
        </div>
      </Form>
    </Dialog>
  );
}
