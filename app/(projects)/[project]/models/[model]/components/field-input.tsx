import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Field } from "@/lib/entities/field.entity";
import { FieldType } from "@/lib/enums/field-type.enum";
import { UseFormReturn } from "react-hook-form";
import RelationCombobox from "./relation-combobox";

export default function FieldInput({
  form,
  current,
}: {
  form: UseFormReturn<Record<string, string | number>>;
  current: Field;
}) {
  switch (current.type) {
    case FieldType.TEXT: {
      return (
        <FormField
          control={form.control}
          name={current.physicalName}
          render={({ field }) => (
            <FormItem>
              <FormLabel>{current.logicalName}</FormLabel>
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
      return <div>To be implemented</div>;
    }

    case FieldType.EMAIL: {
      return (
        <FormField
          control={form.control}
          name={current.physicalName}
          render={({ field }) => (
            <FormItem>
              <FormLabel>{current.logicalName}</FormLabel>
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
              <FormLabel>{current.logicalName}</FormLabel>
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
              <FormLabel>{current.logicalName}</FormLabel>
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
      return <div>To be implemented</div>;
    }

    case FieldType.DATE: {
      return <div>To be implemented</div>;
    }

    case FieldType.MEDIA: {
      return <div>To be implemented</div>;
    }

    case FieldType.RELATION: {
      return <RelationCombobox form={form} current={current} />;
    }

    default: {
      return null;
    }
  }
}
