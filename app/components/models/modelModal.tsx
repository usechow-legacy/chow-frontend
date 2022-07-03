import { Dialog, Transition } from "@headlessui/react";
import { Form } from "@remix-run/react";
import { isUndefined } from "lodash";
import { Fragment, useState } from "react";
import type { ModelFieldType } from "~/interfaces/models/modelField";
import { Button } from "../ui";
import { Input } from "../ui/input";
import Select from "../ui/select";

type Props = {
  field: ModelFieldType | undefined;
  fieldTypes: { id: number; name: string }[];
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
};

export default function ModelModal({
  field,
  fieldTypes,
  isOpen,
  setIsOpen,
}: Props) {
  const [selectedFieldType, setSelectedFieldType] = useState(fieldTypes[0]);
  const isUpdate = !isUndefined(field);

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
              <Dialog.Panel className="w-full max-w-md p-6 text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
                <Dialog.Title
                  as="h3"
                  className="text-lg font-medium leading-6 text-gray-900"
                >
                  {isUpdate ? "Modifica campo" : "Aggiungi campo"}
                </Dialog.Title>
                <Form method="post">
                  <input
                    hidden
                    name="state"
                    value={isUpdate ? "update" : "add"}
                  />
                  <div className="mt-4 space-y-4">
                    <div className="grid grid-cols-2 mt-2 space-x-2">
                      <Input
                        type={"text"}
                        name={"logicalName"}
                        label="Nome"
                        placeholder="Nome"
                        defaultValue={isUpdate ? field?.logical_name : ""}
                      />
                      <Input
                        type={"text"}
                        name={"physicalName"}
                        label="Identificatore"
                        placeholder="Identificatore"
                        defaultValue={isUpdate ? field?.physical_name : ""}
                      />
                    </div>

                    <div>
                      <input
                        hidden
                        name="type_id"
                        value={selectedFieldType.id}
                      />
                      <Select
                        label="Tipo"
                        elements={fieldTypes}
                        selectedElement={selectedFieldType}
                        setSelectedElement={setSelectedFieldType}
                      />
                      {/* <Input
                        type={"text"}
                        name={"type"}
                        label="Tipo"
                        placeholder="Tipo"
                        defaultValue={
                          field?.type ? fieldTypes[field.type].logicalName : ""
                        }
                      /> */}
                    </div>
                  </div>

                  <div className="flex flex-row mt-8 space-x-2">
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={closeModal}
                    >
                      Annulla
                    </Button>
                    <Button type="submit">
                      {isUpdate ? "Modifica" : "Aggiungi"}
                    </Button>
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
