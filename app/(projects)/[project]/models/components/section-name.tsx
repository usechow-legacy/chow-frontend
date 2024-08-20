"use client";

import { updateSection } from "@/actions/sections.actions";
import { Input } from "@/components/ui/input";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Section } from "@/lib/entities/section.entity";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

export default function SectionName({ section }: { section: Section }) {
  const params = useParams<{ project: string }>();
  const [value, setValue] = useState(section.logicalName);
  const [editing, setEditing] = useState(false);

  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && ref.current) {
      ref.current.focus();
    }
  }, [editing]);

  const handleSubmit = async () => {
    if (value !== section.logicalName) {
      setEditing(false);
      await updateSection(params.project, section.id, value);
      toast("Updated!", { description: "Section name has been updated." });
    }
  };

  if (section.id === 0) {
    return <div className="p-0 m-0 text-xs font-semibold text-gray-700 uppercase select-none text-nowrap">{value}</div>;
  }

  return (
    <TooltipProvider delayDuration={100}>
      <form
        onDoubleClick={() => setEditing(true)}
        onSubmit={async (event) => {
          event.preventDefault();
          await handleSubmit();
        }}
      >
        {editing ? (
          <Input
            className="px-0 py-0 m-0 text-xs font-semibold text-gray-900 uppercase border-none shadow-none h-min"
            value={value}
            ref={ref}
            onBlur={async () => {
              await handleSubmit();
            }}
            onChange={(event) => setValue(event.target.value)}
          />
        ) : (
          <Tooltip>
            <TooltipTrigger className="flex flex-row items-center justify-start w-min">
              <div className="p-0 m-0 text-xs font-semibold text-gray-700 uppercase cursor-pointer select-none text-nowrap">
                {value}
              </div>
            </TooltipTrigger>
            <TooltipContent side="right" align="center">
              <p>Double Click to edit</p>
            </TooltipContent>
          </Tooltip>
        )}
      </form>
    </TooltipProvider>
  );
}
