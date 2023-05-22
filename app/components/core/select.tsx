import { Fragment, useEffect } from "react";
import { Listbox, Transition } from "@headlessui/react";
import { Label } from "./label";
import { HiChevronDown } from "react-icons/hi2";
import { useFetcher } from "@remix-run/react";

type Props = {
  label?: string;
  values: Array<{ id: number; label: string }>;
  selected: number;
  loadDataWithFetcher?: boolean;
  setSelected: (id: number) => void;
};

export default function Select({
  label,
  values,
  selected,
  loadDataWithFetcher = false,
  setSelected,
}: Props) {
  const fetcher = useFetcher();
  const _getValueById = (id: number) => {
    return values.find((value) => (value as any).id === id);
  };

  useEffect(() => {
    if (loadDataWithFetcher) {
      fetcher.load("/api/acme-project/models/articoli/relation/15");
    }
  }, []);

  useEffect(() => {
    console.log({ fetcher });
  }, [fetcher]);

  return (
    <div className="relative">
      {label && <Label>{label}</Label>}

      <div className="flex flex-row items-center border rounded-lg border-gray-84">
        <Listbox
          value={selected}
          onChange={(value) => {
            setSelected(_getValueById(value)?.id ?? values[0].id);
          }}
        >
          <div className="w-full">
            <Listbox.Button className="relative w-full px-4 py-3 text-sm text-left bg-white rounded-lg cursor-default">
              <span className="block truncate">
                {_getValueById(selected)?.label}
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
                {_buildList(
                  loadDataWithFetcher && fetcher.data
                    ? fetcher.data?.data?.map((value: any) => ({
                        id: value.id,
                        label: value.id,
                      }))
                    : values
                )}
              </Listbox.Options>
            </Transition>
          </div>
        </Listbox>
      </div>
    </div>
  );
}

const _buildList = (values: Array<{ id: number; label: string }>) => {
  return values.map((value) => (
    <Listbox.Option
      key={value.id}
      className={({ active }) =>
        `relative cursor-default select-none py-2 pl-10 pr-4 ${
          active ? "bg-amber-100 text-amber-900" : "text-gray-900"
        }`
      }
      value={value.id}
    >
      {({ selected }) => (
        <span
          className={`block truncate ${
            selected ? "font-medium" : "font-normal"
          }`}
        >
          {value.label}
        </span>
      )}
    </Listbox.Option>
  ));
};
