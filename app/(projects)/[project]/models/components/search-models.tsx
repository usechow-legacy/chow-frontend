"use client";

import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Model } from "@/lib/entities/model.entity";
import { CaretSortIcon } from "@radix-ui/react-icons";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

export default function SearchModels({ models }: { models: Array<Model> }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");

  const params = useParams<{ project: string }>();
  const router = useRouter();

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" role="combobox" aria-expanded={open} className="justify-between w-64 h-8">
          {value ? (
            <p className="text-gray-500">{models.find((model) => model.physicalName === value)?.logicalName}</p>
          ) : (
            <p className="text-gray-500">Select model</p>
          )}
          <CaretSortIcon className="w-4 h-4 ml-2 opacity-50 shrink-0" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-64 p-0">
        <Command>
          <CommandInput placeholder="Search model" />
          <CommandList>
            <CommandEmpty>No models found.</CommandEmpty>
            <CommandGroup>
              {models.map((model) => (
                <CommandItem
                  key={model.physicalName}
                  value={model.physicalName}
                  onSelect={(currentValue) => {
                    setValue(currentValue === value ? "" : currentValue);
                    setOpen(false);
                    router.push(`/${params.project}/models/${model.physicalName}/content`);
                  }}
                >
                  {model.logicalName}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
