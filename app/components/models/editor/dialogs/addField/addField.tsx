import { Dialog, Transition } from "@headlessui/react";
import { Form, useNavigate, useSearchParams } from "@remix-run/react";
import { Fragment } from "react";
import { IoClose } from "react-icons/io5";
import { Button } from "~/components/ui";
import { Input } from "~/components/ui/input";

type Props = {
  url: string;
};

export default function AddFieldDialog({ url }: Props) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  function closeModal() {
    navigate(url);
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
                      Aggiungi un nuovo campo
                    </Dialog.Title>
                    <IoClose
                      className="cursor-pointer"
                      onClick={() => closeModal()}
                    />
                  </div>

                  <input type="hidden" name="action" value="add_field" />
                  <input
                    type="hidden"
                    name="field_type"
                    value={searchParams.get("field_type") || 0}
                  />
                  <input
                    type="hidden"
                    name="model_id"
                    value={searchParams.get("model_id") || 0}
                  />

                  <div className="space-y-4">
                    <div className="flex flex-row space-x-4">
                      <div className="w-64">
                        <span className="text-xs font-medium text-black">
                          Nome
                        </span>
                        <div className="h-2" />
                        <div className="flex flex-row items-center px-4 py-3 border border-gray-84 rounded-lg">
                          <input
                            type="text"
                            name="logical_name"
                            className="w-full outline-none bg-transparent placeholder:text-gray-40 text-sm"
                            placeholder="Titolo"
                          />
                        </div>
                      </div>
                      <Input
                        name="physical_name"
                        type="text"
                        label="Nome fisico"
                        placeholder="articles"
                      />
                    </div>
                    <Input
                      name="description"
                      type="text"
                      label="Descrizione"
                      placeholder="Descrizione del campo"
                    />
                  </div>

                  <div className="flex flex-row justify-end space-x-4">
                    <div>
                      <Button
                        variant="secondary"
                        type="button"
                        onClick={() => navigate("?action=select_field_type")}
                      >
                        Indietro
                      </Button>
                    </div>

                    <div>
                      <Button type="submit">Salva</Button>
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
