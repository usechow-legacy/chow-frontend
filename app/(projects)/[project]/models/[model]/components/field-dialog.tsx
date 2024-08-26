"use client";

import { addField } from "@/actions/fields.actions";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import Spinner from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { Field } from "@/lib/entities/field.entity";
import { fieldData, FieldType } from "@/lib/enums/field-type.enum";
import { RelationType } from "@/lib/enums/relation-type.enum";
import { getValueSlug } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckIcon } from "@radix-ui/react-icons";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import AdvancedFields from "./advanced-fields";

const formSchema = z.object({
  logicalName: z
    .string({ message: "Name must be a valid string." })
    .min(2, "Name must be at least 2 characters long.")
    .max(50, "Name must be at most 50 characters long."),
  physicalName: z
    .string({ message: "Identifier must be a valid string." })
    .min(2, "Identifier must be at least 2 characters long.")
    .max(50, "Identifier must be at most 50 characters long."),
  description: z
    .string({
      message: "Description must be a valid string.",
    })
    .min(1, "Description must be at least 1 character long.")
    .max(255, "Description must be at most 255 characters long."),
  placeholder: z.string({ message: "Placeholder must be a valid string." }).optional(),
  isDecimal: z.boolean().optional(),
  isMultiple: z.boolean().optional(),
  destinationModel: z.string().optional(),
  displayField: z.string().optional(),
  type: z.string().optional(),
});

export type FieldSchemaType = z.infer<typeof formSchema>;

export default function FieldDialog({
  children,
  type,
  field,
}: {
  children: React.ReactNode;
  type: number;
  field?: Field;
}) {
  const params = useParams<{ project: string; model: string }>();
  const isUpdate = !!field;
  const [pending, setPending] = useState(false);
  const [open, setOpen] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      logicalName: field?.logicalName || "",
      physicalName: field?.physicalName || "",
      description: field?.description || "",
      placeholder: field?.placeholder || "",
      isDecimal: field?.type === FieldType.DECIMAL_NUMBER,
      isMultiple: field?.multipleValues || false,
      destinationModel: field?.relation?.destinationModel || "",
      displayField: field?.relation?.displayField || "",
      type: field?.relation?.relationType || "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setPending(true);
    await addField({
      project: params.project,
      model: params.model,
      type: type,
      logicalName: values.logicalName,
      physicalName: values.physicalName,
      description: values.description,
      placeholder: values.placeholder,
      isDecimal: values.isDecimal,
      isMultiple: values.isMultiple,
      destinationModel: values.destinationModel,
      displayField: values.displayField,
      relationType: values.type as RelationType,
    });

    setOpen(false);
    setPending(false);
  }

  const logicalName = form.watch("logicalName");

  useEffect(() => {
    if (logicalName) {
      form.setValue("physicalName", getValueSlug(logicalName));
      form.trigger("physicalName");
    }
  }, [form, logicalName]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="text-start">{children}</DialogTrigger>
      <DialogContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-2">
            <DialogHeader className="flex flex-row items-center p-4 space-x-4 border-b border-b-gray-200">
              <div className="flex items-center justify-center border border-gray-300 rounded-md shadow-sm size-9">
                {fieldData[type === FieldType.DECIMAL_NUMBER ? FieldType.NUMBER : type].getIcon("size-5")}
              </div>

              <div>
                <DialogTitle>{`Add ${fieldData[
                  type === FieldType.DECIMAL_NUMBER ? FieldType.NUMBER : type
                ].label.toLowerCase()} field`}</DialogTitle>
                <DialogDescription className="text-xs">Fill the form to add new field in this model</DialogDescription>
              </div>
            </DialogHeader>

            <div className="p-4 space-y-4">
              <FormField
                control={form.control}
                name="logicalName"
                render={({ field }) => (
                  <FormItem className="grid grid-cols-[128px_1fr] space-y-1">
                    <div className="grid grid-cols-[128px_1fr] space-y-0 w-full col-span-2 items-center">
                      <FormLabel className="text-sm font-medium text-gray-500">Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Name" className="w-full" {...field} />
                      </FormControl>
                    </div>
                    <FormMessage className="col-start-2" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="physicalName"
                render={({ field }) => (
                  <FormItem className="grid grid-cols-[128px_1fr] space-y-1">
                    <div className="grid grid-cols-[128px_1fr] space-y-0 w-full col-span-2 items-center">
                      <FormLabel className="text-sm font-medium text-gray-500">Identifier</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Identifier"
                          className="w-full"
                          {...field}
                          disabled={isUpdate}
                          onChange={(event) => field.onChange(getValueSlug(event.target.value))}
                        />
                      </FormControl>
                    </div>
                    <FormDescription className="col-start-2 pt-1 text-xs text-gray-600">
                      Must be unique and cannot be changed
                    </FormDescription>
                    <FormMessage className="col-start-2" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem className="grid grid-cols-[128px_1fr] space-y-1">
                    <div className="grid grid-cols-[128px_1fr] space-y-0 w-full col-span-2 items-center">
                      <FormLabel className="text-sm font-medium text-gray-500">Description</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Description" className="w-full resize-none" {...field} />
                      </FormControl>
                    </div>
                    <FormMessage className="col-start-2" />
                  </FormItem>
                )}
              />

              <FormMessage>{form.formState.errors.root?.message}</FormMessage>
            </div>

            <div className="p-4 py-6 space-y-4 border-t border-t-gray-200">
              <AdvancedFields isUpdate={isUpdate} form={form} field={type} />
            </div>

            <DialogFooter className="p-4 border-t border-t-gray-200">
              <DialogClose asChild>
                <Button size="sm" variant="ghost">
                  Cancel
                </Button>
              </DialogClose>

              <Button type="submit" size="sm" className="space-x-1" disabled={pending}>
                {pending ? <Spinner /> : <CheckIcon />}
                <span>Add Field</span>
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
