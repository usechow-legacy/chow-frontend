import { useState } from "react";
import { Listbox } from "@headlessui/react";
import { ArrowDown2 } from "iconsax-react";

type Element = { id: number; name: string };

type Props = {
  elements: Element[];
  label?: string;
  selectedElement: Element;
  setSelectedElement: React.Dispatch<React.SetStateAction<Element>>;
};

export default function Select({
  elements,
  label,
  selectedElement,
  setSelectedElement,
}: Props) {
  return (
    <Listbox value={selectedElement} onChange={setSelectedElement}>
      <div className="flex flex-col space-y-2">
        <div className="flex flex-col space-y-1">
          {label && (
            <span className="text-xs font-medium text-neutral-400">
              {label}
            </span>
          )}
          <Listbox.Button className="flex flex-row items-center px-4 py-3 text-left rounded-md md:text-sm bg-neutral-50">
            <span className="w-full">{selectedElement.name}</span>
            <ArrowDown2 size={16} />
          </Listbox.Button>
        </div>

        <div className="relative">
          <Listbox.Options className="absolute w-full overflow-hidden bg-white rounded-md shadow-md">
            {elements.map((element) => (
              <Listbox.Option key={element.id} value={element}>
                {({ active, selected }) => (
                  <li
                    className={`cursor-pointer md:text-sm flex flex-row items-center px-4 py-3 ${
                      active ? "bg-neutral-100" : "text-black"
                    } ${selected && "bg-neutral-50"}`}
                  >
                    {element.name}
                  </li>
                )}
              </Listbox.Option>
            ))}
          </Listbox.Options>
        </div>
      </div>
    </Listbox>
  );
}
