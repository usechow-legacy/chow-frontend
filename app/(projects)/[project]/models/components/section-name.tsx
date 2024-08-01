"use client";

import { updateSection } from "@/actions/sections.actions";
import { Input } from "@/components/ui/input";
import { Section } from "@/lib/entities/section.entity";
import { useParams } from "next/navigation";
import { MutableRefObject, RefObject, useEffect, useRef, useState } from "react";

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

  return (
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
        <div className="font-semibold text-xs uppercase text-gray-700 p-0 m-0 select-none cursor-pointer">{value}</div>
      )}
    </form>
  );
}
