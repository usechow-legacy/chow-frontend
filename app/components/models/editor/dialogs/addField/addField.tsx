import { Dialog, Transition } from "@headlessui/react";
import { Form, useNavigate, useSearchParams } from "@remix-run/react";
import { Fragment, useEffect, useState } from "react";
import { IoClose, IoReload } from "react-icons/io5";
import slugify from "slugify";
import Button from "~/components/core/button";
import Input from "~/components/core/input";
import Select from "~/components/core/select";
import InputMessage from "~/components/ui/inputMessage";
import type { ModelType } from "~/interfaces/models/model.type";

type Props = {
  url: string;
  models: Array<ModelType>;
};

export default function AddFieldDialog({ url, models }: Props) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [values, setValues] = useState({
    logical_name: "",
    physical_name: "",
    description: "",
  });

  useEffect(() => {
    setValues({
      ...values,
      physical_name: slugify(values.logical_name.toLowerCase()),
    });
  }, [values.logical_name]);

  function closeModal() {
    navigate(url);
  }

  return (
    <Transition appear show={true} as={Fragment}>
      <Dialog as="div" className="relative z-1" onClose={closeModal}>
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
              <Dialog.Panel className="p-4 overflow-visible text-left align-middle transition-all transform bg-white rounded-2xl shadow-xl">
                <Form method="post" className="space-y-6">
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
                    <div>
                      <div className="flex flex-row space-x-4">
                        <div className="w-60">
                          <Input
                            name="logical_name"
                            type="text"
                            label="Nome"
                            placeholder="Titolo"
                            value={values.logical_name}
                            setValue={(value) =>
                              setValues({ ...values, logical_name: value })
                            }
                          />
                        </div>

                        <div className="w-60">
                          <Input
                            name="_physical_name"
                            type="text"
                            label="Identificatore"
                            placeholder="@titolo"
                            disabled
                            value={values.physical_name}
                            setValue={(value) =>
                              setValues({ ...values, physical_name: value })
                            }
                            action={
                              <IoReload
                                size={14}
                                className="cursor-pointer"
                                onClick={() => console.log("Slug reloaded")}
                              />
                            }
                          />

                          <input
                            type="hidden"
                            name="physical_name"
                            value={values.physical_name}
                          />
                        </div>
                      </div>
                      <div className="h-1" />
                      {/* <InputMessage
                        type="error"
                        error="Questo nome fisico è già stato utilizzato."
                      /> */}
                    </div>
                    <Input
                      name="description"
                      type="text"
                      label="Descrizione"
                      placeholder="Descrizione del campo"
                      value={values.description}
                      setValue={(value) =>
                        setValues({ ...values, description: value })
                      }
                    />

                    <div>
                      <Select label="Modello" models={models} />
                    </div>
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
