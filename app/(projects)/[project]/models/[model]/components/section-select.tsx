"use client";

import { useAction } from "next-safe-action/hooks";
import { Section } from "@/lib/entities/section.entity";
import { updateModelSection } from "@/actions/models.actions";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import { useState } from "react";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";

export default function SectionSelect({ sections }: { sections: Array<Section> }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<number>(0);

  const { project, model } = useParams<{ project: string; model: string }>();
  const { execute } = useAction(updateModelSection, {
    onSuccess: () => {
      toast("Updated!", { description: "Model has been moved to the selected section." });
    },
    onError: () => {
      toast("Failed to update", {
        description: "An error occured, please try again later.",
      });
    },
  });

  const handleSelect = (current: string) => {
    setValue(Number.parseInt(current));
    setOpen(false);

    // INFO: no-section will throw error because backend doesn't support it yet
    execute({ project, model, section: Number.parseInt(current) });
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full p-0 border-none shadow-none h-min hover:bg-gray-50 flex flex-row justify-start"
        >
          {sections.find((section) => section.id === value)?.logicalName ? (
            <span className="px-2 py-0.5 text-xs rounded text-primary-600 bg-primary-50 font-medium">
              {sections.find((section) => section.id === value)?.logicalName}
            </span>
          ) : (
            <span className="text-xs text-gray-500 py-0.5 px-2 bg-gray-50">Select a section</span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
        <Command onValueChange={(current) => console.log(current)}>
          <CommandInput placeholder="Search section" />
          <CommandList>
            <CommandEmpty>No section found.</CommandEmpty>
            <CommandGroup>
              <CommandItem value="0" onSelect={handleSelect}>
                No Section
              </CommandItem>

              {sections.map((section) => (
                <CommandItem key={section.id} value={section.id.toString()} onSelect={handleSelect}>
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
