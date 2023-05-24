import { Fragment, useEffect, useState } from "react";
import { Listbox, Transition } from "@headlessui/react";
import { Label } from "./label";
import { HiChevronDown } from "react-icons/hi2";
import { useFetcher, useParams } from "@remix-run/react";

type Props = {
  label?: string;
  selected: number;
  relationFieldId?: number;
  setSelected: (id: number) => void;
};

export default function Select({
  label,
  selected,
  relationFieldId = 0,
  setSelected,
}: Props) {
  const [data, setData] = useState<Array<{ id: number; label: string }>>([]);
  const params = useParams();
  const fetcher = useFetcher();
  const _getValueById = (id: number) => {
    return data?.find((value) => (value as any).id === id);
  };

  useEffect(() => {
    fetcher.load(
      `/api/${params.projectSlug}/models/${params.slug}/relation/${relationFieldId}`
    );
  }, []);

  useEffect(() => {
    if (fetcher.data) {
      setData(
        fetcher.data?.data?.map((value: any) => ({
          id: value.id,
          label: value.nome + " " + value.cognome, // TODO: permettere all'utente di scegliere quale campo visualizzare come label
        }))
      );
    }
  }, [fetcher.data]);

  return (
    <div className="relative">
      {label && <Label>{label}</Label>}

      <div className="flex flex-row items-center border rounded-lg border-gray-84">
        <Listbox
          value={selected}
          onChange={(value) => {
            setSelected(_getValueById(value)?.id ?? data[0].id);
          }}
        >
          <div className="w-full">
            <Listbox.Button className="relative w-full px-4 py-3 text-sm text-left bg-white rounded-lg cursor-default">
              {selected ? (
                _getValueById(selected)?.label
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
                {_buildList(data, selected)}
              </Listbox.Options>
            </Transition>
          </div>
        </Listbox>
      </div>
    </div>
  );
}

const _buildList = (
  values: Array<{ id: number; label: string }>,
  selected: number
) => {
  return values.map((value) => (
    <Listbox.Option
      key={value.id}
      className={({ active }) =>
        `relative cursor-default select-none py-2 px-4 hover:bg-black hover:bg-opacity-5 m-2 rounded ${
          active ? "bg-amber-100 text-amber-900" : "text-gray-900"
        } ${selected === value.id && "bg-primary bg-opacity-20"}`
      }
      value={value.id}
    >
      <span className={"block truncate"}>{value.label}</span>
    </Listbox.Option>
  ));
};
