import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Checkbox } from "@/components/ui/checkbox";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import RichText from "@/components/ui/rich-text";
import { Field } from "@/lib/entities/field.entity";
import { Media } from "@/lib/entities/media.entity";
import { FieldType } from "@/lib/enums/field-type.enum";
import { cn } from "@/lib/utils";
import { CalendarIcon } from "@radix-ui/react-icons";
import { format } from "date-fns";
import { UseFormReturn } from "react-hook-form";
import SelectMedia from "../../../components/select-media";
import FieldSettings from "./field-settings";
import RelationCombobox from "./relation-combobox";

export default function FieldInput({
  form,
  current,
  media,
}: {
  form: UseFormReturn<Record<string, string | number>>;
  current: Field;
  media: Array<Media>;
}) {
  switch (current.type) {
    case FieldType.TEXT: {
      return (
        <FormField
          control={form.control}
          name={current.physicalName}
          render={({ field }) => (
            <FormItem>
              <FieldSettings field={current}>
                <FormLabel>{current.logicalName}</FormLabel>
              </FieldSettings>

              <FormControl>
                <Input placeholder={current.placeholder || current.logicalName} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      );
    }

    case FieldType.RICH_TEXT: {
      return (
        <FormField
          control={form.control}
          name={current.physicalName}
          render={({ field }) => (
            <FormItem className="col-span-2">
              <FieldSettings field={current}>
                <FormLabel>{current.logicalName}</FormLabel>
              </FieldSettings>
              <FormControl>
                <RichText
                  placeholder={current.placeholder || undefined}
                  content={field.value as string}
                  onChange={field.onChange}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      );
    }

    case FieldType.EMAIL: {
      return (
        <FormField
          control={form.control}
          name={current.physicalName}
          render={({ field }) => (
            <FormItem>
              <FieldSettings field={current}>
                <FormLabel>{current.logicalName}</FormLabel>
              </FieldSettings>
              <FormControl>
                <Input placeholder={current.placeholder || current.logicalName} {...field} type="email" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      );
    }

    case FieldType.HIDDEN_TEXT: {
      return (
        <FormField
          control={form.control}
          name={current.physicalName}
          render={({ field }) => (
            <FormItem>
              <FieldSettings field={current}>
                <FormLabel>{current.logicalName}</FormLabel>
              </FieldSettings>
              <FormControl>
                <Input placeholder={current.placeholder || current.logicalName} {...field} type="password" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      );
    }

    case FieldType.NUMBER:
    case FieldType.DECIMAL_NUMBER: {
      return (
        <FormField
          control={form.control}
          name={current.physicalName}
          render={({ field }) => (
            <FormItem>
              <FieldSettings field={current}>
                <FormLabel>{current.logicalName}</FormLabel>
              </FieldSettings>
              <FormControl>
                <Input placeholder={current.placeholder || current.logicalName} {...field} type="number" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      );
    }

    case FieldType.BOOLEAN: {
      return (
        <FormField
          control={form.control}
          name={current.physicalName}
          render={({ field }) => (
            <FormItem>
              <Checkbox {...field} checked={field.value as any} onCheckedChange={field.onChange} />
              <FormLabel>{current.logicalName}</FormLabel>
              <FormMessage />
            </FormItem>
          )}
        />
      );
    }

    case FieldType.DATE: {
      return (
        <FormField
          control={form.control}
          name={current.physicalName}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FieldSettings field={current}>
                <FormLabel>{current.logicalName}</FormLabel>
              </FieldSettings>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant={"outline"}
                      className={cn("pl-3 text-left font-normal", !field.value && "text-muted-foreground")}
                    >
                      {field.value ? format(field.value, "PPP") : <span>{current.placeholder || "Pick a date"}</span>}
                      <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={field.value as unknown as Date}
                    onSelect={field.onChange}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )}
        />
      );
    }

    case FieldType.MEDIA: {
      return (
        <SelectMedia
          media={media}
          current={current}
          onChange={(selected) => form.setValue(current.physicalName, selected.join(","))}
        />
      );
    }

    case FieldType.RELATION: {
      return <RelationCombobox form={form} current={current} />;
    }

    default: {
      return null;
    }
  }
}
