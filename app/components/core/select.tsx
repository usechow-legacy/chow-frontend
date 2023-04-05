import { Fragment, useState } from "react";
import { Listbox, Transition } from "@headlessui/react";
import type { ModelType } from "~/interfaces/models/model.type";
import { Label } from "./label";
import { HiChevronDown } from "react-icons/hi2";

type Props = {
  label?: string;
  models: Array<ModelType>;
};

export default function Select({ label, models }: Props) {
  const [selected, setSelected] = useState<ModelType>(models[0]);

  return (
    <div className="relative">
      {label && <Label>{label}</Label>}
      <div className="flex flex-row items-center border rounded-lg border-gray-84">
        <Listbox value={selected} onChange={setSelected}>
          <div className="w-full">
            <Listbox.Button className="relative w-full px-4 py-3 text-sm text-left bg-white rounded-lg cursor-default">
              <span className="block truncate">{selected.logical_name}</span>
              <span className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                <HiChevronDown
                  className="w-4 h-4 text-gray-400"
                  aria-hidden="true"
                />
              </span>
            </Listbox.Button>
            <Transition
              as={Fragment}
              leave="transition ease-in duration-100"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <Listbox.Options className="absolute z-20 w-full py-1 mt-2 overflow-auto text-base bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">
                {models.map((model) => (
                  <Listbox.Option
                    key={model.id}
                    className={({ active }) =>
                      `relative cursor-default select-none py-2 pl-10 pr-4 ${
                        active ? "bg-amber-100 text-amber-900" : "text-gray-900"
                      }`
                    }
                    value={model.id}
                  >
                    {({ selected }) => (
                      <span
                        className={`block truncate ${
                          selected ? "font-medium" : "font-normal"
                        }`}
                      >
                        {model.logical_name}
                      </span>
                    )}
                  </Listbox.Option>
                ))}
              </Listbox.Options>
            </Transition>
          </div>
        </Listbox>
      </div>
    </div>
  );
}
