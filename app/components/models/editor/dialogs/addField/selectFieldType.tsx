import { Dialog, Transition } from "@headlessui/react";
import { Form, useNavigate, useSearchParams } from "@remix-run/react";
import { Fragment, useState } from "react";
import { IoClose } from "react-icons/io5";
import { Button } from "~/components/ui";
import FieldType from "./fieldType";

type Props = {
  url: string;
};

export default function SelectFieldTypeDialog({ url }: Props) {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<number>(0);
  const [searchParams] = useSearchParams();

  function closeModal() {
    navigate(url);
  }

  function handleSelection(id: number) {
    setSelected(id);
  }

  return (
    <Transition appear show={true} as={Fragment}>
      <Dialog as="div" className="relative z-10" onClose={closeModal}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-25" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex items-center justify-center min-h-full p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="p-4 overflow-hidden text-left align-middle transition-all transform bg-white rounded shadow-xl">
                <Form method="post" className="space-y-4">
                  <div className="flex flex-row items-center justify-between">
                    <Dialog.Title
                      as="h3"
                      className="text-lg font-medium leading-6 text-gray-900"
                    >
                      Seleziona il tipo di campo
                    </Dialog.Title>
                    <IoClose
                      className="cursor-pointer"
                      onClick={() => closeModal()}
                    />
                  </div>

                  <input
                    type="hidden"
                    name="action"
                    value="select_field_type"
                  />

                  <div className="flex flex-row w-full space-x-4">
                    <div className="w-full space-y-3">
                      <FieldType
                        id={0}
                        label="Testo"
                        icon="T"
                        selected={selected}
                        onClick={handleSelection}
                      />
                      <FieldType
                        id={1}
                        label="Testo formattato"
                        icon="TF"
                        selected={selected}
                        onClick={handleSelection}
                      />
                      <FieldType
                        id={2}
                        label="Email"
                        icon="@"
                        selected={selected}
                        onClick={handleSelection}
                      />
                      <FieldType
                        id={3}
                        label="Password"
                        icon="P"
                        selected={selected}
                        onClick={handleSelection}
                      />
                    </div>

                    <div className="w-full space-y-3">
                      <FieldType
                        id={4}
                        label="Numero"
                        icon="N"
                        selected={selected}
                        onClick={handleSelection}
                      />
                      <FieldType
                        id={5}
                        label="Media"
                        icon="M"
                        selected={selected}
                        onClick={handleSelection}
                      />
                      <FieldType
                        id={6}
                        label="Relazione"
                        icon="R"
                        selected={selected}
                        onClick={handleSelection}
                      />
                    </div>
                  </div>

                  <div className="flex flex-row justify-end space-x-4">
                    <div>
                      <Button
                        variant="secondary"
                        type="button"
                        onClick={closeModal}
                      >
                        Annulla
                      </Button>
                    </div>

                    <div>
                      <Button
                        type="button"
                        onClick={() =>
                          navigate(
                            `?action=add_field&model_id=${searchParams.get(
                              "model_id"
                            )}&field_type=${selected}`
                          )
                        }
                      >
                        Avanti
                      </Button>
                    </div>
                  </div>
                </Form>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}
