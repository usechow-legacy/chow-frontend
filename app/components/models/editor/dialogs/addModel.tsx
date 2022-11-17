import { Dialog, Transition } from "@headlessui/react";
import { useNavigate } from "@remix-run/react";
import { Fragment } from "react";
import { IoClose } from "react-icons/io5";
import { Input } from "~/components/ui/input";
import PrimaryButton from "~/components/ui/primaryButton";

type Props = {};

export default function AddModelDialog({}: Props) {
  const navigate = useNavigate();

  function closeModal() {
    console.log({ navigate });
    navigate("/projects/1/models");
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
                <div className="flex flex-row items-center justify-between">
                  <Dialog.Title
                    as="h3"
                    className="text-lg font-medium leading-6 text-gray-900"
                  >
                    Aggiungi un nuovo modello
                  </Dialog.Title>
                  <IoClose className="cursor-pointer" />
                </div>
                <div className="h-4" />
                <Input
                  type="text"
                  label="Nome del modello"
                  placeholder="Inserisci il nome del modello..."
                />
                <div className="h-4" />
                <div className="flex flex-row justify-end w-full">
                  <PrimaryButton>Avanti</PrimaryButton>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}
