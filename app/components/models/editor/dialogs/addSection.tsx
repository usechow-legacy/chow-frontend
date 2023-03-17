import { Dialog, Transition } from "@headlessui/react";
import { Form, useNavigate } from "@remix-run/react";
import { Fragment } from "react";
import { IoClose } from "react-icons/io5";
import { Button } from "~/components/ui";
import { Input } from "~/components/ui/input";

type Props = {
  url: string;
};

export default function AddSectionModal({ url }: Props) {
  const navigate = useNavigate();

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
              <Dialog.Panel className="w-full max-w-md p-4 overflow-hidden text-left align-middle transition-all transform bg-white rounded shadow-xl">
                <Form method="post" className="space-y-4">
                  <div className="flex flex-row items-center justify-between">
                    <Dialog.Title
                      as="h3"
                      className="text-lg font-medium leading-6 text-gray-900"
                    >
                      Aggiungi una nuova sezione
                    </Dialog.Title>
                    <IoClose className="cursor-pointer" />
                  </div>

                  <input type="hidden" name="action" value="add_section" />

                  <Input
                    name="logical_name"
                    type="text"
                    label="Nome della sezione"
                    placeholder="Inserisci il nome della sezione..."
                  />
                  <Input
                    name="physical_name"
                    type="text"
                    label="Identificativo della sezione"
                    placeholder="Inserisci l'identificativo..."
                  />

                  <div className="flex flex-row justify-end space-x-4">
                    <div>
                      <Button
                        type="button"
                        variant="secondary"
                        onClick={closeModal}
                      >
                        Annulla
                      </Button>
                    </div>
                    <div>
                      <Button type="submit">Avanti</Button>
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
