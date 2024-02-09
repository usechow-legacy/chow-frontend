import { Fragment } from "react";
import { Listbox, Transition } from "@headlessui/react";
import { Label } from "./label";
import { HiArrowsRightLeft, HiChevronDown, HiXMark } from "react-icons/hi2";
import { isArray } from "lodash";

type ListElementType = {
  id: number;
  label: string;
};

type Props = {
  label?: string;
  values: Array<ListElementType>;
  selected: Array<ListElementType>;
  setSelected: (values: Array<ListElementType>) => void;
  disabled?: boolean;
  required?: boolean;
  multiple?: boolean;
};

export default function Select({
  label,
  values,
  selected,
  setSelected,
  disabled = false,
  required = false,
  multiple = false,
}: Props) {
  const _getValueById = (id: number) => {
    return values?.find((value) => value.id === id);
  };

  return (
    <div className="relative">
      {label && (
        <Label>
          {label}
          {required && <span className="text-error ml-0.5">*</span>}
        </Label>
      )}

      <div className="flex flex-row items-center border rounded-lg border-gray-84">
        <Listbox
          disabled={disabled}
          value={selected}
          onChange={(value: unknown) => {
            const currentSelectedElement = _getValueById(value as number);

            if (multiple) {
              if (
                selected.find(
                  (selectedValue) =>
                    selectedValue.id === currentSelectedElement?.id
                )
              ) {
                setSelected(
                  selected.filter(
                    (selectedValue) =>
                      selectedValue.id !== currentSelectedElement?.id
                  )
                );
              } else {
                setSelected([...selected, currentSelectedElement!]);
              }
            } else {
              setSelected([currentSelectedElement!]);
            }
          }}
        >
          <div className="w-full">
            <Listbox.Button
              className={`relative w-full px-4 py-3 text-sm text-left rounded-lg cursor-default ${
                disabled ? "bg-gray-94" : "bg-white"
              }`}
            >
              {!multiple && selected[0] ? (
                <span>{selected[0].label}</span>
              ) : (
                <span className="text-black text-opacity-50">Seleziona...</span>
              )}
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
              <Listbox.Options className="absolute z-20 w-full mt-2 overflow-auto text-base bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">
                {_buildList(values, selected)}
              </Listbox.Options>
            </Transition>
          </div>
        </Listbox>
      </div>

      {multiple && selected && isArray(selected) && selected.length > 0 && (
        <div className="flex flex-col p-2 bg-gray-94 space-y-2 rounded-lg mt-2">
          {selected.map((value) => (
            <div
              key={value.id}
              className="w-full border border-gray-84 p-2 rounded-lg flex flex-col space-y-4 bg-white"
            >
              <div className="flex flex-row space-x-2 justify-between items-center w-full">
                <div className="flex flex-row space-x-2 justify-center items-center">
                  <HiArrowsRightLeft />

                  <p className="text-black text-opacity-70 text-sm font-medium">
                    {value.label}
                  </p>
                </div>

                <HiXMark
                  size={16}
                  className="cursor-pointer stroke-1"
                  onClick={() => {
                    setSelected(
                      selected.filter(
                        (selectedValue) => selectedValue.id !== value.id
                      )
                    );
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const _buildList = (
  values: Array<ListElementType>,
  selectedValues: Array<ListElementType>
) => {
  return values.map((value) => (
    <Listbox.Option
      key={value.id}
      className={({ active }) =>
        `relative cursor-default select-none py-2 px-4 hover:bg-black hover:bg-opacity-5 m-2 rounded ${
          active ? "bg-amber-100 text-amber-900" : "text-gray-900"
        } ${
          selectedValues?.find(
            (selectedElement) => selectedElement.id === value.id
          ) && "bg-primary bg-opacity-20"
        }`
      }
      value={value.id}
    >
      <span className={"block truncate"}>{value.label}</span>
    </Listbox.Option>
  ));
};
