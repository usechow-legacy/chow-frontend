import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CaretSortIcon, CheckIcon } from "@radix-ui/react-icons";
import { useState } from "react";
import useEditorState from "~/store/editor.store";
import SectionDialog from "../models/editor/dialogs/section.dialog";
import { CommandList } from "cmdk";

type Props = {
  type: "models" | "pages";
  data: Array<{ value: string; label: string }>;
  value: string;
  setValue: (value: string) => void;
};

export function ComboBox({ type, data, value, setValue }: Props) {
  const { sectionDialogState } = useEditorState((state) => state);

  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("");

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" role="combobox" aria-expanded={open} className="justify-between w-full">
          {value ? data.find((item) => item.value === value)?.label : "Seleziona una sezione..."}
          <CaretSortIcon className="w-4 h-4 ml-2 opacity-50 shrink-0" />
        </Button>
      </PopoverTrigger>

      <PopoverContent className="p-0" align="end">
        <Command>
          <CommandInput
            placeholder="Seleziona una sezione..."
            value={filter}
            onValueChange={(input) => {
              setFilter(input);
            }}
          />
          <CommandList>
            <CommandEmpty>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => {
                  sectionDialogState.setOpenAndType(true, type);
                  setOpen(false);
                }}
              >
                {`Crea sezione '${filter}'`}
              </Button>
            </CommandEmpty>

            <CommandGroup>
              {data.map((item) => (
                <CommandItem
                  key={item.value}
                  value={item.value}
                  onSelect={(currentValue) => {
                    setValue(currentValue === value ? "" : currentValue);
                    setOpen(false);
                  }}
                >
                  <CheckIcon className={cn("mr-2 h-4 w-4", value === item.value ? "opacity-100" : "opacity-0")} />
                  {item.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>

      <SectionDialog value={filter} setValue={(value) => setValue(value)} />
    </Popover>
  );
}
