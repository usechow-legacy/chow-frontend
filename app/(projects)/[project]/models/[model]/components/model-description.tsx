"use client";

import { updateModel } from "@/actions/models.actions";
import { Textarea } from "@/components/ui/textarea";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import useAutosizeTextArea from "@/lib/hooks/autosize-text-area";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export default function ModelDescription({ description, identifier }: { description: string; identifier: string }) {
  const params = useParams<{ project: string }>();
  const [value, setValue] = useState(description);
  const [editing, setEditing] = useState(false);

  const ref = useRef<HTMLTextAreaElement>(null);
  useAutosizeTextArea(ref.current, value);

  useEffect(() => {
    if (editing && ref.current) {
      ref.current.focus();
    }
  }, [editing]);

  const handleSubmit = async () => {
    setEditing(false);
    await updateModel(params.project, identifier, { description: value });
  };

  return (
    <TooltipProvider delayDuration={100}>
      <form
        onDoubleClick={() => setEditing(true)}
        className="cursor-pointer"
        onSubmit={async (event) => {
          event.preventDefault();
          await handleSubmit();
        }}
      >
        {editing ? (
          <Textarea
            className="px-0 py-0 m-0 text-sm text-gray-700 border-none shadow-none resize-none"
            value={value}
            ref={ref}
            onBlur={handleSubmit}
            onChange={(event) => setValue(event.target.value)}
            placeholder="Model description"
            rows={1}
          />
        ) : (
          <Tooltip>
            <TooltipTrigger className="flex flex-row items-center justify-start cursor-pointer text-start">
              <p className="w-full text-sm text-gray-700">{value}</p>
            </TooltipTrigger>
            <TooltipContent side="left" align="center">
              <p>Double Click to edit</p>
            </TooltipContent>
          </Tooltip>
        )}
      </form>
    </TooltipProvider>
  );
}
