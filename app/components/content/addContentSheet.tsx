import { Dialog, Transition } from "@headlessui/react";
import { useNavigate } from "@remix-run/react";
import { Fragment, useState } from "react";
import { IoClose } from "react-icons/io5";
import type { ModelType } from "~/interfaces/models/model.type";
import Button from "../core/button";
import Input from "../core/input";

type Props = { url: string; model: ModelType };

export default function AddContentSheet({ url, model }: Props) {
  const [isShowing, setIsShowing] = useState(true);
  const navigate = useNavigate();

  function closeModal() {
    setIsShowing(false);
  }

  return (
    <Transition appear show={isShowing} as={Fragment}>
      <Dialog as="div" className="relative z-10" onClose={closeModal}>
        <Transition.Child
          as={Fragment}
          enter="ease-in duration-400"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-out duration-300"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-25" />
        </Transition.Child>

        <Transition.Child
          as={Fragment}
          enter="ease-in duration-300"
          enterFrom="opacity-0 translate-x-full"
          enterTo="opacity-100 translate-x-0"
          leave="ease-out duration-300"
          leaveFrom="opacity-100 translate-x-0"
          leaveTo="opacity-0 translate-x-full"
          afterLeave={() => navigate(url)}
        >
          <div className="fixed inset-0 flex justify-end h-full w-full">
            <div className="flex h-full text-center">
              <Dialog.Panel className="p-4 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl">
                <div>
                  <div className="flex flex-row items-center justify-between">
                    <Dialog.Title
                      as="h3"
                      className="text-lg font-medium leading-6 text-gray-900"
                    >
                      Aggiungi un nuovo campo
                    </Dialog.Title>
                    <IoClose className="cursor-pointer" />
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
              </Dialog.Panel>
            </div>
          </div>
        </Transition.Child>
      </Dialog>
    </Transition>

    // <div
    //   className="fixed inset-0 bg-black bg-opacity-25 cursor-pointer"
    //   onClick={closeModal}
    // >
    //   <div className="absolute bg-white h-full right-0 top-0 p-4 space-y-4">
    //     <div className="flex flex-row items-center justify-between">
    //       <h3 className="text-lg font-medium leading-6 text-gray-900">
    //         Aggiungi un nuovo campo
    //       </h3>
    //       <IoClose className="cursor-pointer" onClick={() => closeModal()} />
    //     </div>

    //     <div className="flex flex-col justify-between space-y-6">
    //       <div className="grid grid-cols-2 gap-x-4 gap-y-4">
    //         {model?.fields?.map((field) => (
    //           <div key={field.id}>
    //             <div className="w-60">
    //               <Input
    //                 label={field.logical_name}
    //                 type="text"
    //                 name={field.physical_name}
    //                 placeholder={field.logical_name}
    //                 value=""
    //                 setValue={() => {}}
    //               />
    //             </div>
    //           </div>
    //         ))}
    //       </div>

    //       <div className="flex flex-row space-x-4">
    //         <Button className="w-full" variant="secondary">
    //           Annulla
    //         </Button>
    //         <Button className="w-full">Salva</Button>
    //       </div>
    //     </div>
    //   </div>
    // </div>
  );
}
