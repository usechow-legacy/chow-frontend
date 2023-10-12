import { useNavigate, useSearchParams } from "@remix-run/react";
import { useState } from "react";
import Button from "~/components/core/button";
import Actions from "~/constants/actions.constants";
import { getAllFieldTypes } from "~/data/fields.data";
import FieldType from "./fieldType";
import Dialog from "~/components/core/dialog";

type Props = {
  url: string;
};

export default function SelectFieldTypeDialog({ url }: Props) {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<number>(0);
  const [searchParams] = useSearchParams();

  function handleSelection(id: number) {
    setSelected(id);
  }

  return (
    <Dialog title="Seleziona il tipo del campo">
      <div className="space-y-6">
        <input type="hidden" name="action" value={Actions.SELECT_FIELD_TYPE} />

        <div className="grid w-full grid-cols-2 gap-4">
          {getAllFieldTypes({ size: 32 }).map((fieldType) => (
            <FieldType
              key={fieldType.id}
              id={fieldType.id}
              selected={selected}
              onClick={handleSelection}
            />
          ))}
        </div>

        <div className="flex flex-row justify-end space-x-4">
          <div>
            <Button
              variant="secondary"
              type="button"
              onClick={() => {
                navigate(-1);
              }}
            >
              Annulla
            </Button>
          </div>

          <div>
            <Button
              type="button"
              onClick={(event) => {
                searchParams.delete("action");

                searchParams.append("action", Actions.ADD_FIELD);
                searchParams.append("field_type", selected.toString());

                navigate(`?${searchParams.toString()}`);
              }}
            >
              Avanti
            </Button>
          </div>
        </div>
      </div>
    </Dialog>
  );
}
