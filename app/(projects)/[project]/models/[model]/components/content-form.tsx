"use client";

import { Form } from "@/components/ui/form";
import { Model } from "@/lib/entities/model.entity";
import { FieldType } from "@/lib/enums/field-type.enum";
import { useForm } from "react-hook-form";
import FieldInput from "./field-input";
import { SheetFooter } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { CheckIcon } from "@radix-ui/react-icons";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Media } from "@/lib/entities/media.entity";
import { useEffect } from "react";
import { addContent } from "@/actions/content.actions";

export default function ContentForm({ project, model, media }: { project: string; model: Model; media: Array<Media> }) {
  const form = useForm({
    defaultValues: model.fields?.reduce((acc, field) => {
      if (
        field.type === FieldType.TEXT ||
        field.type === FieldType.EMAIL ||
        field.type === FieldType.HIDDEN_TEXT ||
        field.type === FieldType.DATE ||
        field.type === FieldType.RICH_TEXT ||
        field.type === FieldType.MEDIA ||
        field.type === FieldType.RELATION
      ) {
        acc[field.physicalName as string] = "";
      } else if (field.type === FieldType.NUMBER || field.type === FieldType.DECIMAL_NUMBER) {
        acc[field.physicalName as string] = 0;
      }
      return acc;
    }, {} as Record<string, string | number>),
  });

  // 2. Define a submit handler.
  async function onSubmit(values: Record<string, string | number>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    console.log(values);
    await addContent(project, model.physicalName, values);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col h-full overflow-hidden">
        <ScrollArea className="flex flex-col flex-1 w-full px-4 overflow-hidden">
          <div className="pb-4 gap-4 grid grid-cols-2">
            {model.fields?.map((field) => (
              <FieldInput key={field.physicalName} form={form} current={field} media={media} />
            ))}
          </div>
        </ScrollArea>

        <SheetFooter className="px-4 py-4 border-t border-t-gray-200 h-min">
          <Button size="sm" variant="ghost">
            Cancel
          </Button>

          <Button type="submit" size="sm" className="space-x-1">
            <CheckIcon />
            <span>Save</span>
          </Button>
        </SheetFooter>
      </form>
    </Form>
  );
}
