"use client";

import { getModelByPhysicalName } from "@/actions/models.actions";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Spinner from "@/components/ui/spinner";
import { Switch } from "@/components/ui/switch";
import { useEditorContext } from "@/contexts/editor.context";
import { Model } from "@/lib/entities/model.entity";
import { FieldType } from "@/lib/enums/field-type.enum";
import { RelationType } from "@/lib/enums/relation-type.enum";
import { cn } from "@/lib/utils";
import { createFieldSchema } from "@/schemas/field.schemas";
import { useParams } from "next/navigation";
import { useState } from "react";
import { UseFormReturn } from "react-hook-form";
import * as v from "valibot";

export default function AdvancedFields({
  isUpdate = false,
  form,
  field,
}: {
  isUpdate?: boolean;
  form: UseFormReturn<v.InferInput<typeof createFieldSchema>>;
  field: FieldType;
}) {
  const params = useParams<{ project: string; model: string }>();
  const context = useEditorContext();
  const [model, setModel] = useState<Model | undefined>(undefined);
  const [pendingModelFetch, setPendingModelFetch] = useState(false);

  switch (field) {
    case FieldType.TEXT:
    case FieldType.RICH_TEXT:
    case FieldType.EMAIL:
    case FieldType.HIDDEN_TEXT:
    case FieldType.DATE:
    case FieldType.BOOLEAN: {
      return (
        <FormField
          control={form.control}
          name="placeholder"
          render={({ field }) => (
            <FormItem className="grid grid-cols-[128px_1fr] space-y-1">
              <div className="grid grid-cols-[128px_1fr] space-y-0 w-full col-span-2 items-center">
                <FormLabel className="text-sm font-medium text-gray-500">Placeholder</FormLabel>
                <FormControl>
                  <Input placeholder="Field placeholder" className="w-full" {...field} />
                </FormControl>
              </div>
              <FormMessage className="col-start-2" />
            </FormItem>
          )}
        />
      );
    }

    case FieldType.NUMBER:
    case FieldType.DECIMAL_NUMBER: {
      return (
        <>
          <FormField
            control={form.control}
            name="placeholder"
            render={({ field }) => (
              <FormItem className="grid grid-cols-[128px_1fr] space-y-1">
                <div className="grid grid-cols-[128px_1fr] space-y-0 w-full col-span-2 items-center">
                  <FormLabel className="text-sm font-medium text-gray-500">Placeholder</FormLabel>
                  <FormControl>
                    <Input placeholder="Field placeholder" className="w-full" {...field} />
                  </FormControl>
                </div>
                <FormMessage className="col-start-2" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="isDecimal"
            render={({ field }) => (
              <FormItem className="grid grid-cols-[128px_1fr] space-y-1">
                <div className="flex flex-row items-center justify-between w-full col-span-2 space-y-0">
                  <FormLabel className="text-sm font-medium text-gray-500">
                    This field can have decimal numbers
                  </FormLabel>
                  <FormControl>
                    <Switch disabled={isUpdate} checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                </div>
                <FormMessage className="col-start-2" />
              </FormItem>
            )}
          />
        </>
      );
    }

    case FieldType.MEDIA: {
      return (
        <FormField
          control={form.control}
          name="isMultiple"
          render={({ field }) => (
            <FormItem className="grid grid-cols-[128px_1fr] space-y-1">
              <div className="flex flex-row items-center justify-between w-full col-span-2 space-y-0">
                <FormLabel className="text-sm font-medium text-gray-500">This field can have multiple files</FormLabel>
                <FormControl>
                  <Switch disabled={isUpdate} checked={field.value} onCheckedChange={field.onChange} />
                </FormControl>
              </div>
              <FormMessage className="col-start-2" />
            </FormItem>
          )}
        />
      );
    }

    case FieldType.RELATION: {
      return (
        <>
          <FormField
            control={form.control}
            name="destinationModel"
            render={({ field }) => (
              <FormItem className="grid grid-cols-[128px_1fr] space-y-1">
                <div className="grid grid-cols-[128px_1fr] space-y-0 w-full col-span-2 items-center">
                  <FormLabel className="text-sm font-medium text-gray-500">Model</FormLabel>
                  <Select
                    disabled={isUpdate}
                    onValueChange={async (value) => {
                      setPendingModelFetch(true);
                      field.onChange(value);

                      const response = await getModelByPhysicalName(params.project, value);
                      setModel(response.data);
                      setPendingModelFetch(false);
                    }}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a relation model" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {context.models.map((model) => (
                        <SelectItem key={model.id} value={model.physicalName}>
                          {model.logicalName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <FormMessage className="col-start-2" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="displayField"
            render={({ field }) => (
              <FormItem className="grid grid-cols-[128px_1fr] space-y-1">
                <div className="grid grid-cols-[128px_1fr] space-y-0 w-full col-span-2 items-center">
                  <FormLabel className="text-sm font-medium text-gray-500">Display Field</FormLabel>
                  <Select disabled={isUpdate || !model} onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder={!!model ? "Select a display field" : "Select a model first"} />
                        {pendingModelFetch && <Spinner variant="secondary" />}
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {model?.fields?.map((field) => (
                        <SelectItem key={field.id} value={field.physicalName}>
                          {field.logicalName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <FormMessage className="col-start-2" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="relationType"
            render={({ field }) => (
              <FormItem className="grid grid-cols-[128px_1fr] space-y-1">
                <div className="grid grid-cols-[128px_1fr] space-y-0 w-full col-span-2 items-center">
                  <FormLabel className="text-sm font-medium text-gray-500">Type</FormLabel>
                  <FormControl>
                    <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-row">
                      <FormItem className="relative flex items-center w-full space-y-0">
                        <FormControl className="w-full">
                          <RadioGroupItem
                            disabled={isUpdate}
                            value={RelationType.ONE_TO_ONE}
                            className={cn(
                              "w-full text-opacity-0 rounded-md aspect-auto h-9",
                              field.value === RelationType.ONE_TO_ONE &&
                                "bg-primary-50 border-primary-500 hover:bg-primary-50 hover:border-primary-500 focus:bg-primary-50 focus:border-primary-500"
                            )}
                          />
                        </FormControl>
                        <FormLabel
                          className={cn(
                            "absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2 text-nowrap",
                            field.value === RelationType.ONE_TO_ONE &&
                              "text-primary-600 hover:text-primary-600 focus:hover:text-primary-600"
                          )}
                        >
                          One to One
                        </FormLabel>
                      </FormItem>

                      <FormItem className="relative flex items-center w-full space-y-0">
                        <FormControl className="w-full">
                          <RadioGroupItem
                            disabled={isUpdate}
                            value={RelationType.ONE_TO_MANY}
                            className={cn(
                              "w-full text-opacity-0 rounded-md aspect-auto h-9",
                              field.value === RelationType.ONE_TO_MANY &&
                                "bg-primary-50 border-primary-500 hover:bg-primary-50 hover:border-primary-500 focus:bg-primary-50 focus:border-primary-500"
                            )}
                          />
                        </FormControl>
                        <FormLabel
                          className={cn(
                            "absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2 text-nowrap",
                            field.value === RelationType.ONE_TO_MANY &&
                              "text-primary-600 hover:text-primary-600 focus:hover:text-primary-600"
                          )}
                        >
                          One to Many
                        </FormLabel>
                      </FormItem>

                      <FormItem className="relative flex items-center w-full space-y-0">
                        <FormControl className="w-full">
                          <RadioGroupItem
                            disabled={isUpdate}
                            value={RelationType.MANY_TO_MANY}
                            className={cn(
                              "w-full text-opacity-0 rounded-md aspect-auto h-9",
                              field.value === RelationType.MANY_TO_MANY &&
                                "bg-primary-50 border-primary-500 hover:bg-primary-50 hover:border-primary-500 focus:bg-primary-50 focus:border-primary-500"
                            )}
                          />
                        </FormControl>
                        <FormLabel
                          className={cn(
                            "absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2 text-nowrap",
                            field.value === RelationType.MANY_TO_MANY &&
                              "text-primary-600 hover:text-primary-600 focus:hover:text-primary-600"
                          )}
                        >
                          Many to Many
                        </FormLabel>
                      </FormItem>
                    </RadioGroup>
                  </FormControl>
                </div>

                <FormMessage />
              </FormItem>
            )}
          />
        </>
      );
    }
  }

  return <div>unsupported field</div>;
}
