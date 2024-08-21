"use client";

import { useAction } from "next-safe-action/hooks";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Section } from "@/lib/entities/section.entity";
import { updateModelSection } from "@/actions/models.actions";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import { useState } from "react";

export default function SectionSelect({ sections }: { sections: Array<Section> }) {
  const [value, setValue] = useState<number | null>(null);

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

  return (
    <Select
      defaultValue="0"
      value={value?.toString()}
      onValueChange={(selected) => {
        setValue(Number.parseInt(selected));
        // INFO: no-section will throw error because backend doesn't support it yet
        execute({ project, model, section: Number.parseInt(selected) });
      }}
    >
      <SelectTrigger className="w-full p-0 border-none shadow-none h-min hover:bg-gray-50">
        {sections.find((section) => section.id === value)?.logicalName ? (
          <span className="px-2 py-0.5 text-xs rounded text-primary-600 bg-primary-50 font-medium">
            {sections.find((section) => section.id === value)?.logicalName}
          </span>
        ) : (
          <span className="text-xs text-gray-500 py-0.5 px-2 bg-gray-50">Select a section</span>
        )}
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="0">No Section</SelectItem>
        {sections.map((section) => (
          <SelectItem key={section.id} value={section.id.toString()}>
            {section.logicalName}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
