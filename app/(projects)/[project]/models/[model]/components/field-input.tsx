import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import RichText from "@/components/ui/rich-text";
import { Field } from "@/lib/entities/field.entity";
import { Media } from "@/lib/entities/media.entity";
import { BooleanType, FieldType } from "@/lib/enums/field-type.enum";
import { cn } from "@/lib/utils";
import { CalendarIcon } from "@radix-ui/react-icons";
import { format } from "date-fns";
import { UseFormReturn } from "react-hook-form";
import SelectMedia from "../../../components/select-media";
import RelationCombobox from "./relation-combobox";
import BooleanField from "./boolean-field";

export default function FieldInput({
  form,
  current,
  row = {},
}: {
  form: UseFormReturn<Record<string, string | number>>;
  current: Field;
  row?: Record<string, unknown>;
}) {
  switch (current.type) {
    case FieldType.TEXT: {
      return (
        <FormField
          control={form.control}
          name={current.physicalName}
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                {current.logicalName} {current.required && <span className="text-error-600">*</span>}
              </FormLabel>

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
              <FormLabel>
                {current.logicalName} {current.required && <span className="text-error-600">*</span>}
              </FormLabel>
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
              <FormLabel>
                {current.logicalName} {current.required && <span className="text-error-600">*</span>}
              </FormLabel>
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
              <FormLabel>
                {current.logicalName} {current.required && <span className="text-error-600">*</span>}
              </FormLabel>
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
              <FormLabel>
                {current.logicalName} {current.required && <span className="text-error-600">*</span>}
              </FormLabel>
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
        <BooleanField
          form={form}
          current={current}
          defaultValue={row && row[current.physicalName] ? BooleanType.TRUE : BooleanType.FALSE}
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
              <FormLabel>
                {current.logicalName} {current.required && <span className="text-error-600">*</span>}
              </FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant={"outline"}
                      className={cn("pl-3 text-left font-normal", !field.value && "text-muted-foreground")}
                    >
                      {field.value ? format(field.value, "PPP") : <span>{current.placeholder || "Pick a date"}</span>}
                      <CalendarIcon className="w-4 h-4 ml-auto opacity-50" />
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
          current={current}
          defaultValue={
            row && (row[current.physicalName] as Array<Media>)
              ? (row[current.physicalName] as Array<Media>).map((media) => media.id)
              : []
          }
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
