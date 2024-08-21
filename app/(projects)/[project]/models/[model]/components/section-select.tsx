"use client";

import { useAction } from "next-safe-action/hooks";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Section } from "@/lib/entities/section.entity";
import { updateModelSection } from "@/actions/models.actions";
import { useParams } from "next/navigation";

export default function SectionSelect({ sections }: { sections: Array<Section> }) {
  const { project, model } = useParams<{ project: string; model: string }>();
  const { execute } = useAction(updateModelSection);

  return (
    <Select onValueChange={(value) => execute({ project, model, section: Number.parseInt(value) })}>
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Theme" />
      </SelectTrigger>
      <SelectContent>
        {sections.map((section) => (
          <SelectItem key={section.id} value={section.id.toString()}>
            {section.logicalName}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
