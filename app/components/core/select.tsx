import { Fragment } from "react";
import { Listbox, Transition } from "@headlessui/react";
import type { ModelType } from "~/interfaces/models/model.type";
import { Label } from "./label";
import { HiChevronDown } from "react-icons/hi2";

type Props = {
  label?: string;
  models: Array<ModelType>;
  selected: number;
  setSelected: (id: number) => void;
};

export default function Select({
  label,
  models,
  selected,
  setSelected,
}: Props) {
  const _getModelById = (id: number) => {
    return models.find((model) => model.id === id);
  };

  return (
    <div className="relative">
      {label && <Label>{label}</Label>}

      <div className="flex flex-row items-center border rounded-lg border-gray-84">
        <Listbox
          value={selected}
          onChange={(value) => {
            setSelected(_getModelById(value)?.id ?? models[0].id);
          }}
        >
          <div className="w-full">
            <Listbox.Button className="relative w-full px-4 py-3 text-sm text-left bg-white rounded-lg cursor-default">
              <span className="block truncate">
                {_getModelById(selected)?.logical_name}
              </span>
              <span className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                <HiChevronDown className="w-4 h-4 text-gray-400" />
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
