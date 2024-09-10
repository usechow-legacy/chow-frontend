"use client";

import { getRelationContent } from "@/actions/content.actions";
import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Field } from "@/lib/entities/field.entity";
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
  const params = useParams<{ project: string }>();
  const [relationContent, setRelationContent] = useState<Array<Record<string, unknown>>>([]);

  useEffect(() => {
    getRelationContent(params.project, current.physicalName).then((response) => {
      if (response.success && !!response.data) {
        setRelationContent(response.data);
      }
    });
  }, []);

  return (
    <FormField
      control={form.control}
      name={current.physicalName}
      render={({ field }) => (
        <FormItem className="flex flex-col">
          <FormLabel>
            {current.logicalName} {current.required && <span className="text-error-600">*</span>}
          </FormLabel>
          <Popover>
            <PopoverTrigger asChild>
              <FormControl>
                <Button
                  variant="outline"
                  role="combobox"
                  className={cn("w-full justify-between", !field.value && "text-muted-foreground")}
                >
                  <SelectedItem
                    item={relationContent.find((item) => item.id === field.value)}
                    displayField={current.relation?.displayField!}
                  />
                  <CaretSortIcon className="ml-2 h-4 w-4 shrink-0 opacity-50" />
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
                      <CommandItem
                        value={String(item.id)}
                        key={item.id as number}
                        onSelect={() => {
                          form.setValue(current.physicalName, item.id as string);
                        }}
                      >
                        <CheckIcon
                          className={cn("mr-2 h-4 w-4", item.value === field.value ? "opacity-100" : "opacity-0")}
                        />
                        {item[current.relation?.displayField!] as string}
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

function SelectedItem({ item = undefined, displayField }: { item?: Record<string, unknown>; displayField: string }) {
  if (!item || !displayField) {
    return <span>Select an item</span>;
  }

  return <span>{item[displayField] as string}</span>;
}
