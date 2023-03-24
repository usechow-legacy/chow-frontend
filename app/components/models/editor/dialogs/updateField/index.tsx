import { Dialog, Transition } from "@headlessui/react";
import { Form, useNavigate, useSearchParams } from "@remix-run/react";
import { Fragment } from "react";
import { IoClose, IoReload } from "react-icons/io5";
import Button from "~/components/core/button";
import Input from "~/components/core/input";
import type { FieldType } from "~/interfaces/models/field.type";

type Props = {
  url: string;
  field: FieldType;
};

export default function UpdateFieldDialog({ url, field }: Props) {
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
              <Dialog.Panel className="p-4 overflow-hidden text-left align-middle transition-all transform bg-white rounded-2xl shadow-xl">
                <Form method="post" className="space-y-6">
                  <div className="flex flex-row items-center justify-between">
                    <Dialog.Title
                      as="h3"
                      className="text-lg font-medium leading-6 text-gray-900"
                    >
                      Modifica il campo
                    </Dialog.Title>
                    <IoClose
                      className="cursor-pointer"
                      onClick={() => closeModal()}
                    />
                  </div>

                  <input type="hidden" name="action" value="edit_field" />
                  <input
                    type="hidden"
                    name="field"
                    value={searchParams.get("field") as string}
                  />

                  <div className="space-y-4">
                    <div className="flex flex-row space-x-4">
                      <div className="w-60">
                        <Input
                          name="logical_name"
                          type="text"
                          label="Nome"
                          placeholder="Articoli"
                          defaultValue={field.logical_name}
                        />
                      </div>
                      <div className="w-60">
                        <Input
                          name="physical_name"
                          type="text"
                          label="Identificatore"
                          placeholder="@titolo"
                          disabled
                          defaultValue={field.physical_name}
                          action={
                            <IoReload
                              size={14}
                              className="cursor-pointer"
                              onClick={() => console.log("Slug reloaded")}
                            />
                          }
                        />
                      </div>
                    </div>
                    <Input
                      name="description"
                      type="text"
                      label="Descrizione"
                      placeholder="Descrizione del campo"
                      defaultValue={field.description}
                    />
                  </div>

                  <div className="flex flex-row justify-end space-x-4">
                    <Form method="post">
                      <input type="hidden" name="action" value="delete_field" />
                      <input
                        type="hidden"
                        name="field"
                        value={field.physical_name}
                      />

                      <Button variant="error" type="submit">
                        Elimina
                      </Button>
                    </Form>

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
