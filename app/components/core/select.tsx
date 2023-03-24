import { Fragment, useState } from "react";
import { Listbox, Transition } from "@headlessui/react";
import type { ModelType } from "~/interfaces/models/model.type";
import { IoChevronDown } from "react-icons/io5";
import { Label } from "./label";

type Props = {
  label?: string;
  models: Array<ModelType>;
};

export default function Select({ label, models }: Props) {
  const [selected, setSelected] = useState<ModelType>(models[0]);

  return (
    <div className="">
      {label && <Label>{label}</Label>}
      <div className="h-1" />
      <div className="flex flex-row items-center border border-gray-84 rounded-lg">
        <Listbox value={selected} onChange={setSelected}>
          <div className="w-full">
            <Listbox.Button className="relative px-4 py-3 w-full cursor-default rounded-lg bg-white text-left text-sm">
              <span className="block truncate">{selected.logical_name}</span>
              <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
                <IoChevronDown
                  className="h-4 w-4 text-gray-400"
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
              <Listbox.Options className="absolute z-20 mt-2 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">
                {models.map((model) => (
                  <Listbox.Option
                    key={model.id}
                    className={({ active }) =>
                      `relative cursor-default select-none py-2 pl-10 pr-4 ${
                        active ? "bg-amber-100 text-amber-900" : "text-gray-900"
                      }`
                    }
                    value={model.logical_name}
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
