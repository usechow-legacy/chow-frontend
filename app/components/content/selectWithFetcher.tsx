import { useEffect, useState } from "react";
import { useFetcher } from "@remix-run/react";
import Select from "../core/select";

type Props = {
  label?: string;
  selected: number;
  labelFieldName: string;
  url: string;
  setSelected: (id: number) => void;
  required?: boolean;
};

export default function SelectWithFetcher({
  label,
  selected = 0,
  labelFieldName,
  url,
  setSelected,
  required = false,
}: Props) {
  const [data, setData] = useState<Array<{ id: number; label: string }>>([]);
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
    />
  );
}
