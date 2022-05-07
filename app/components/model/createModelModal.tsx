import { Fragment } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { redirect } from "@remix-run/node";

type Props = {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

export async function action({ request }: { request: Request }) {
  return redirect(`/models/articles`);
}

export default function CreateModelModal({ isOpen, setIsOpen }: Props) {
  function closeModal() {
    setIsOpen(false);
  }

  return (
    <Transition appear show={isOpen} as={Fragment}>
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
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-sm bg-white p-6 text-left align-middle shadow-xl transition-all">
                <Dialog.Title
                  as="h3"
                  className="text-xl font-semibold leading-6 text-gray-900"
                >
                  Crea un nuovo modello
                </Dialog.Title>
                <form method="post" action="/models">
                  <div className="mt-4 flex flex-col space-y-2">
                    <div className="">
                      <label htmlFor="name" className="text-sm font-medium">
                        Nome
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        placeholder="Inserisci il nome del modello"
                        className="w-full outline-none border rounded-md px-4 py-2"
                      />
                    </div>
                    <div className="">
                      <label
                        htmlFor="description"
                        className="text-sm font-medium"
                      >
                        Descrizione
                      </label>
                      <input
                        type="text"
                        name="description"
                        id="description"
                        placeholder="Inserisci la descrizione del modello"
                        className="w-full outline-none border rounded-md px-4 py-2"
                      />
                    </div>
                  </div>

                  <div className="mt-4 flex flex-row space-x-4 justify-end">
                    <button
                      type="button"
                      className="outline-none"
                      onClick={closeModal}
                    >
                      Annulla
                    </button>
                    <button
                      type="submit"
                      className="outline-none bg-black text-white py-2 px-6 rounded-sm"
                      onClick={() => {
                        console.log("Salva");
                      }}
                    >
                      Salva
                    </button>
                  </div>
                </form>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}
