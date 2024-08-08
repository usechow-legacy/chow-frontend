"use client";

import { getRelationContent } from "@/actions/content.actions";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Field } from "@/lib/entities/field.entity";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { UseFormReturn } from "react-hook-form";
import FieldSettings from "./field-settings";

export default function RelationCombobox({
  form,
  current,
}: {
  form: UseFormReturn<Record<string, string | number>>;
  current: Field;
}) {
  const params = useParams<{ project: string }>();
  const [relationContent, setRelationContent] = useState<Array<Record<string, unknown>>>([]);

  useEffect(() => {
    getRelationContent(params.project, current.physicalName).then((response) => {
      if (response.success && !!response.data) {
        setRelationContent(response.data);
      }
    });
  }, []);

  return (
    <FormField
      control={form.control}
      name={current.physicalName}
      render={({ field }) => (
        <FormItem>
          <FieldSettings field={current}>
            <FormLabel>{current.logicalName}</FormLabel>
          </FieldSettings>
          <Select onValueChange={field.onChange}>
            <FormControl>
              <SelectTrigger>
                <SelectValue placeholder="Select an item" />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              {relationContent?.map((item, index) => (
                <SelectItem key={index} value={(item.id as number).toString()}>
                  {item[current.relation?.displayField!] as string}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
