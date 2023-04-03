import { useNavigate } from "@remix-run/react";
import { useEffect, useState } from "react";
import { IoClose } from "react-icons/io5";
import type { ModelType } from "~/interfaces/models/model.type";
import Button from "../core/button";
import Input from "../core/input";
import type Actions from "~/constants/actions.constants";

type Props = {
  url: string;
  model: ModelType;
  action: Actions.ADD_CONTENT | Actions.EDIT_CONTENT;
};

export default function AddContentSheet({ url, model }: Props) {
  const [isShowing, setIsShowing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setIsShowing(true);
  }, []);

  function closeModalClickingOutside(
    event: React.MouseEvent<HTMLDivElement> | undefined
  ) {
    if (event && event.target === event.currentTarget) {
      closeModal();
    }
  }

  function closeModal() {
    setIsShowing(false);
    setTimeout(() => navigate(url), 300);
  }

  return (
    <div
      className={`transition-opacity ease-in-out absolute top-0 bottom-0 left-0 right-0 duration-150 bg-black bg-opacity-25 cursor-pointer ${
        isShowing ? "opacity-100" : "opacity-0"
      }`}
      onClick={closeModalClickingOutside}
    >
      <div
        className={`cursor-default transition-transform ease-in-out flex flex-col duration-300 absolute bg-white h-screen right-0 top-0 p-4 space-y-6 ${
          isShowing ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-row items-center justify-between">
          <h3 className="text-lg font-medium leading-6 text-gray-900">
            Aggiungi un nuovo campo
          </h3>
          <IoClose className="cursor-pointer" onClick={() => closeModal()} />
        </div>

        <div className="flex flex-col justify-between flex-1">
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
