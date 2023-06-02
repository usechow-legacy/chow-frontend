import { useEffect, useState } from "react";
import { useFetcher } from "@remix-run/react";
import Select from "../core/select";

type Props = {
  label?: string;
  selected: number;
  url: string;
  setSelected: (id: number) => void;
};

export default function SelectWithFetcher({
  label,
  selected,
  url,
  setSelected,
}: Props) {
  const [data, setData] = useState<Array<{ id: number; label: string }>>([]);
  const fetcher = useFetcher();

  useEffect(() => {
    fetcher.load(url);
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

  useEffect(() => {
    console.log(data);
  }, [data]);

  return (
    <Select
      label={label}
      values={data}
      selected={selected}
      setSelected={setSelected}
    />
  );
}
