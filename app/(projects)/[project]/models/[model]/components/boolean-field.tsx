"use client";

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Field } from "@/lib/entities/field.entity";
import { BooleanType } from "@/lib/enums/field-type.enum";
import { cn } from "@/lib/utils";
import { useEffect } from "react";
import { UseFormReturn } from "react-hook-form";

export default function BooleanField({
  form,
  current,
  defaultValue = BooleanType.FALSE,
}: {
  form: UseFormReturn<Record<string, string | number>>;
  current: Field;
  defaultValue?: BooleanType;
}) {
  useEffect(() => {
    if (form) {
      form.setValue(current.physicalName, defaultValue);
    }
  }, [defaultValue]);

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
            <RadioGroup onValueChange={field.onChange} className="flex flex-row">
              <FormItem className="relative flex items-center w-full space-y-0">
                <FormControl className="w-full">
                  <RadioGroupItem
                    value={BooleanType.FALSE}
                    className={cn(
                      "w-full text-opacity-0 rounded-md aspect-auto h-9",
                      field.value === BooleanType.FALSE &&
                        "bg-primary-50 border-primary-500 hover:bg-primary-50 hover:border-primary-500 focus:bg-primary-50 focus:border-primary-500"
                    )}
                  />
                </FormControl>
                <FormLabel
                  className={cn(
                    "absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2 text-nowrap",
                    field.value === BooleanType.FALSE &&
                      "text-primary-600 hover:text-primary-600 focus:hover:text-primary-600"
                  )}
                >
                  False
                </FormLabel>
              </FormItem>

              <FormItem className="relative flex items-center w-full space-y-0">
                <FormControl className="w-full">
                  <RadioGroupItem
                    value={BooleanType.TRUE}
                    className={cn(
                      "w-full text-opacity-0 rounded-md aspect-auto h-9",
                      field.value === BooleanType.TRUE &&
                        "bg-primary-50 border-primary-500 hover:bg-primary-50 hover:border-primary-500 focus:bg-primary-50 focus:border-primary-500"
                    )}
                  />
                </FormControl>
                <FormLabel
                  className={cn(
                    "absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2 text-nowrap",
                    field.value === BooleanType.TRUE &&
                      "text-primary-600 hover:text-primary-600 focus:hover:text-primary-600"
                  )}
                >
                  True
                </FormLabel>
              </FormItem>
            </RadioGroup>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
