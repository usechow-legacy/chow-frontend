import { useEffect, useState } from "react";
import { useFetcher } from "@remix-run/react";
import Select from "../core/select";

type ListElementType = {
  id: number;
  label: string;
};

type Props = {
  label?: string;
  defaultSelected?: Array<ListElementType>;
  selected: Array<ListElementType>;
  labelFieldName: string;
  url: string;
  setSelected: (values: Array<ListElementType>) => void;
  required?: boolean;
  multiple?: boolean;
};

export default function SelectWithFetcher({
  label,
  defaultSelected = [],
  selected = [],
  labelFieldName,
  url,
  setSelected,
  required = false,
  multiple = false,
}: Props) {
  const [data, setData] = useState<Array<{ id: number; label: string }>>([
    ...selected,
  ]);
  const fetcher = useFetcher();

  useEffect(() => {
    fetcher.load(url);
  }, []);

  useEffect(() => {
    if (fetcher.data) {
      setData(
        (fetcher.data as any)?.data?.map((value: any) => ({
          id: value.id,
          label: value[labelFieldName],
        }))
      );
    }
  }, [fetcher.data]);

  return (
    <Select
      label={label}
      values={data}
      selected={selected}
      setSelected={setSelected}
      required={required}
      multiple={multiple}
    />
  );
}
