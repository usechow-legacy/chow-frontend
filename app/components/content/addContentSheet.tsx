import { useNavigate } from "@remix-run/react";
import { IoClose } from "react-icons/io5";
import type { ModelType } from "~/interfaces/models/model.type";
import Button from "../core/button";
import Input from "../core/input";

type Props = { url: string; model: ModelType };

export default function AddContentSheet({ url, model }: Props) {
  const navigate = useNavigate();

  function closeModal() {
    navigate(url);
  }

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-25 cursor-pointer"
      onClick={closeModal}
    >
      <div className="absolute bg-white h-full right-0 top-0 p-4 space-y-4">
        <div className="flex flex-row items-center justify-between">
          <h3 className="text-lg font-medium leading-6 text-gray-900">
            Aggiungi un nuovo campo
          </h3>
          <IoClose className="cursor-pointer" onClick={() => closeModal()} />
        </div>

        <div className="flex flex-col justify-between space-y-6">
          <div className="grid grid-cols-2 gap-x-4 gap-y-4">
            {model?.fields?.map((field) => (
              <div key={field.id}>
                <div className="w-60">
                  <Input
                    label={field.logical_name}
                    type="text"
                    name={field.physical_name}
                    placeholder={field.logical_name}
                    value=""
                    setValue={() => {}}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-row space-x-4">
            <Button className="w-full" variant="secondary">
              Annulla
            </Button>
            <Button className="w-full">Salva</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
