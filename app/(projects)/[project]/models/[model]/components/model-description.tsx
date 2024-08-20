"use client";

import { updateModel } from "@/actions/models.actions";
import { Textarea } from "@/components/ui/textarea";
import useAutosizeTextArea from "@/lib/hooks/autosize-text-area";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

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
    if (value !== description) {
      setEditing(false);
      await updateModel(params.project, identifier, { description: value });
      toast("Updated!", { description: "Model description has been updated." });
    }
  };

  return (
    <form
      onDoubleClick={() => setEditing(true)}
      className="cursor-pointer"
      onSubmit={async (event) => {
        event.preventDefault();
        await handleSubmit();
      }}
    >
      <Textarea
        className="text-sm text-gray-700 shadow-none resize-none"
        value={value}
        ref={ref}
        onBlur={handleSubmit}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Model description"
        rows={1}
      />
    </form>
  );
}
