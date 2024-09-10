"use client";

import { getRelationContent } from "@/actions/content.actions";
import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Field } from "@/lib/entities/field.entity";
import { RelationType } from "@/lib/enums/relation-type.enum";
import { cn } from "@/lib/utils";
import { CaretSortIcon, CheckIcon } from "@radix-ui/react-icons";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { UseFormReturn } from "react-hook-form";

export default function RelationCombobox({
  form,
  current,
}: {
  form: UseFormReturn<Record<string, string | number>>;
  current: Field;
}) {
  const isManyToMany = current.relation?.relationType === RelationType.MANY_TO_MANY;
  const params = useParams<{ project: string }>();
  const [relationContent, setRelationContent] = useState<Array<Record<string, unknown>>>([]);
  const [selected, setSelected] = useState<Array<{ id: number; label: string }>>([]);
  const [open, setOpen] = useState(false);

  const handleSelection = (value: string) => {
    const found = relationContent.find((item) => item.id === parseInt(value));

    if (!found) return;

    if (isManyToMany) {
      if (selected.find((item) => item.id === parseInt(value))) {
        setSelected((prevState) => prevState.filter((stateValue) => stateValue.id !== parseInt(value)));
      } else {
        setSelected((prevState) => [
          ...prevState,
          { id: parseInt(value), label: found[current.relation?.displayField!] as string },
        ]);
      }

      return;
    }

    if (selected[0]?.id === parseInt(value)) {
      setSelected([]);
    } else {
      setSelected([{ id: parseInt(value), label: found[current.relation?.displayField!] as string }]);
    }
    setOpen(false);
  };

  useEffect(() => {
    getRelationContent(params.project, current.physicalName).then((response) => {
      if (response.success && !!response.data) {
        setRelationContent(response.data);
      }
    });
  }, []);

  useEffect(() => {
    if (form && current) {
      form.setValue(current.physicalName, selected.map((item) => item.id).join(","));
    }
  }, [form, current, selected]);

  return (
    <FormField
      control={form.control}
      name={current.physicalName}
      render={({ field }) => (
        <FormItem className="flex flex-col">
          <FormLabel>
            {current.logicalName} {current.required && <span className="text-error-600">*</span>}
          </FormLabel>
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <FormControl>
                <Button
                  variant="outline"
                  role="combobox"
                  className={cn("w-full justify-between", !field.value && "text-muted-foreground")}
                >
                  {isManyToMany ? "Select items" : <SelectedItem item={selected[0]} />}
                  <CaretSortIcon className="w-4 h-4 ml-2 opacity-50 shrink-0" />
                </Button>
              </FormControl>
            </PopoverTrigger>
            <PopoverContent className="w-[--radix-popover-trigger-width] max-h-[--radix-popover-content-available-height] p-0">
              <Command>
                <CommandInput placeholder="Search item..." />
                <CommandList>
                  <CommandEmpty>No items found.</CommandEmpty>
                  <CommandGroup>
                    {relationContent?.map((item) => (
                      <CommandItem value={String(item.id)} key={item.id as number} onSelect={handleSelection}>
                        <CheckIcon
                          className={cn(
                            "mr-2 h-4 w-4",
                            selected.find((selectedItem) => (item.id as number) === selectedItem.id)
                              ? "opacity-100"
                              : "opacity-0"
                          )}
                        />
                        {item[current.relation?.displayField!] as string}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>

          {isManyToMany && (
            <div className="flex flex-col">
              {selected.map((item) => (
                <span key={item.id}>{item.label}</span>
              ))}
            </div>
          )}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

function SelectedItem({ item = undefined }: { item?: { id: number; label: string } }) {
  if (!item) {
    return <span>Select an item</span>;
  }

  return <span>{item.label as string}</span>;
}
