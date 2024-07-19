import { UseFormReturn } from "react-hook-form";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import { FieldType } from "~/interfaces/fields/field.type";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import { cn } from "~/lib/utils";
import { CaretSortIcon, CheckIcon, MinusIcon } from "@radix-ui/react-icons";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "../ui/command";
import { useEffect, useState } from "react";
import { useFetcher, useParams } from "@remix-run/react";
import { ServiceResponse } from "~/interfaces/core.type";
import { RelationTypes } from "~/constants/relationTypes.constants";
import { Muted } from "../typography";

type Item = { value: string; label: string };

type Props = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  form: UseFormReturn<Record<string, string | number>, any, undefined>;
  currentField: FieldType;
};

export default function RelationCombobox({ form, currentField }: Props) {
  const params = useParams();
  const fetcher = useFetcher();
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState<Array<Item>>([]);
  const selectedItems = form.watch(currentField.physical_name) as string;
  const isMultiple = currentField.relation.relation_type === RelationTypes.MANY_TO_MANY;

  useEffect(() => {
    if (items.length === 0) {
      fetcher.load(`/api/${params.projectSlug}/models/${params.slug}/relation/${currentField.physical_name}`);
    }
  }, []);

  useEffect(() => {
    if (fetcher && fetcher.data && fetcher.state === "idle") {
      const response = fetcher.data as ServiceResponse<{ [key: string]: string }>;

      if (response.success) {
        setItems(
          (response.data as unknown as Array<{ [key: string]: unknown }>)?.map((item) => ({
            value: item.id,
            label: item[currentField.relation.physical_name] as string,
          })) as Array<Item>,
        );
      } else {
        form.setError(currentField.physical_name, {
          type: "server",
          message: "Si è verificato un errore, riprova più tardi.",
        });
      }
    }

    setLoading(fetcher.state === "submitting" || fetcher.state === "loading");
  }, [fetcher]);

  return (
    <FormField
      control={form.control}
      name={currentField.physical_name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{currentField.logical_name}</FormLabel>
          <Popover>
            <PopoverTrigger asChild className="w-full">
              <FormControl>
                <Button
                  variant="outline"
                  role="combobox"
                  className={cn("w-full justify-between", !field.value && "text-muted-foreground")}
                >
                  {getTriggerLabel(selectedItems, items)}
                  <CaretSortIcon className="w-4 h-4 ml-2 opacity-50 shrink-0" />
                </Button>
              </FormControl>
            </PopoverTrigger>

            {isMultiple && (
              <div className="max-h-[130px] space-y-2 overflow-y-auto no-scrollbar">
                {selectedItems &&
                  selectedItems?.split(",") &&
                  selectedItems
                    ?.split(",")
                    .filter((item) => item !== "")
                    .map((id) => (
                      <div
                        key={id}
                        className="flex flex-row items-center justify-between w-full px-2 border rounded-md border-muted"
                      >
                        <Muted>{items.find((item) => item.value.toString() === id)?.label}</Muted>
                        <Button
                          variant="ghost"
                          size="icon"
                          type="button"
                          onClick={() => {
                            const set = new Set(selectedItems?.split(","));
                            set.delete(id);
                            set.delete("");
                            form.setValue(currentField.physical_name, Array.from(set).join(","));
                          }}
                        >
                          <MinusIcon />
                        </Button>
                      </div>
                    ))}
              </div>
            )}

            <PopoverContent className="w-full p-0">
              <Command>
                <CommandInput placeholder="Cerca..." className="h-9" />
                <CommandEmpty>{loading ? "Loading..." : "No items found"}</CommandEmpty>

                <CommandList>
                  <CommandGroup>
                    {items.map((item) => (
                      <CommandItem
                        value={item.value.toString()}
                        key={item.value}
                        onSelect={() => {
                          if (!isMultiple) {
                            form.setValue(currentField.physical_name, item.value.toString());
                            return;
                          }

                          const set = new Set(selectedItems?.split(","));
                          // Toggle item
                          if (set.has(item.value.toString())) {
                            set.delete(item.value.toString());
                          } else {
                            set.add(item.value.toString());
                          }

                          // Remove empty string
                          set.delete("");
                          form.setValue(currentField.physical_name, Array.from(set).join(","));
                        }}
                      >
                        {item.label}
                        <CheckIcon
                          className={cn(
                            "ml-auto h-4 w-4",
                            new Set(selectedItems?.split("")).has(item.value.toString()) ? "opacity-100" : "opacity-0",
                          )}
                        />
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

const getTriggerLabel = (selectedItems: string, items: Array<Item>) => {
  if (!selectedItems) {
    return "Seleziona elemento";
  }

  const selectedItemsArrey = selectedItems?.split(",");
  selectedItemsArrey?.filter((item) => item !== "");

  if (!selectedItemsArrey || selectedItemsArrey.length === 0) {
    return "Seleziona elemento";
  }

  if (selectedItemsArrey.length === 1) {
    return items.find((item) => item.value.toString() === selectedItemsArrey[0])?.label;
  }

  return `${selectedItemsArrey.length} elementi selezionati`;
};
