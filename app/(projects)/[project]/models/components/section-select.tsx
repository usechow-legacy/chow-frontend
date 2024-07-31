"use client";

import { addSection } from "@/actions/sections.actions";
import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Section } from "@/lib/entities/section.entity";
import { cn, getValueSlug } from "@/lib/utils";
import { CheckIcon } from "@radix-ui/react-icons";
import { useParams } from "next/navigation";
import { useState } from "react";

export function SectionSelect({ sections }: { sections: Array<Section> }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [query, setQuery] = useState("");
  const params = useParams<{ project: string; model: string }>();

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between border-none p-0 py-1.5 m-0 h-min"
        >
          {value ? (
            sections.find((section) => section.id.toString() === value)?.logicalName
          ) : (
            <span className="text-gray-500">Select section</span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[--radix-popover-trigger-width] max-h-[--radix-popover-content-available-height] p-0">
        <Command>
          <CommandInput placeholder="Search section" value={query} onValueChange={setQuery} />
          <CommandEmpty
            className="flex w-full items-center justify-start px-4 py-2 space-x-2 hover:bg-gray-50 cursor-pointer"
            onClick={async (event) => {
              event.preventDefault();
              const response = await addSection(params.project, query, getValueSlug(query));
              console.log(response);
            }}
          >
            <span className="text-xs text-gray-500">create</span>
            <p className="bg-primary-50 text-primary-600 text-xs font-medium px-1.5 py-0.5 rounded-sm">{query}</p>
          </CommandEmpty>
          <CommandList>
            <CommandGroup>
              {sections
                .filter((section) => section.logicalName.includes(query))
                .map((section) => (
                  <CommandItem
                    key={section.id}
                    value={section.id.toString()}
                    onSelect={(currentValue) => {
                      setValue(currentValue === value ? "" : currentValue);
                      setOpen(false);
                    }}
                  >
                    <CheckIcon
                      className={cn("mr-2 h-4 w-4", value === section.id.toString() ? "opacity-100" : "opacity-0")}
                    />
                    {section.logicalName}
                  </CommandItem>
                ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
