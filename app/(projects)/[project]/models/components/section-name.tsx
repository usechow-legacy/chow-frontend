"use client";

import { updateSection } from "@/actions/sections.actions";
import { Input } from "@/components/ui/input";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Section } from "@/lib/entities/section.entity";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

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

  if (section.id === 0) {
    return <div className="font-semibold text-xs uppercase text-gray-700 p-0 m-0 select-none text-nowrap">{value}</div>;
  }

  return (
    <TooltipProvider delayDuration={100}>
      <form
        onDoubleClick={() => setEditing(true)}
        onSubmit={async (event) => {
          event.preventDefault();
          setEditing(false);
          await updateSection(params.project, section.id, value);
        }}
      >
        {editing ? (
          <Input
            className="font-semibold text-xs uppercase px-0 py-0 m-0 text-gray-900 h-min border-none shadow-none"
            value={value}
            ref={ref}
            onBlur={async () => {
              setEditing(false);
              await updateSection(params.project, section.id, value);
            }}
            onChange={(event) => setValue(event.target.value)}
          />
        ) : (
          <Tooltip>
            <TooltipTrigger className="flex flex-row w-min items-center justify-start">
              <div className="font-semibold text-xs uppercase text-gray-700 p-0 m-0 select-none cursor-pointer text-nowrap">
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
