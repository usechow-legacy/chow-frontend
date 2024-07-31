"use client";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import Action from "@/lib/actions";
import { Model } from "@/lib/entities/model.entity";
import { fieldData } from "@/lib/enums/field-type.enum";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckIcon, Cross2Icon, PlusIcon } from "@radix-ui/react-icons";
import { useForm } from "react-hook-form";
import slugify from "slugify";
import { z } from "zod";
import DeleteModelAlert from "./delete-model-alert";
import { Section } from "@/lib/entities/section.entity";
import { SectionSelect } from "../../components/section-select";

const formSchema = z.object({
  logicalName: z.string().min(2).max(50),
  physicalName: z.string().min(2).max(50),
  section: z.number(),
  description: z.string().min(1).max(255),
});

export default function Editor({
  children,
  action,
  sections,
  model = undefined,
}: {
  children: React.ReactNode;
  action: Action;
  sections: Array<Section>;
  model?: Model | undefined;
}) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      logicalName: model?.logicalName || "",
      physicalName: model?.physicalName || "",
      section: model?.sectionId || undefined,
      description: model?.description || "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    console.log(values);
  }

  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="flex flex-col h-full">
        <SheetHeader className="flex flex-row w-full justify-between items-center border-b border-b-gray-200 px-4 py-2">
          <div className="flex flex-row">
            <DeleteModelAlert />

            <Button size="sm" variant="ghost" className="space-x-1 text-gray-500 h-6">
              <PlusIcon />
              <span>Add Content</span>
            </Button>
          </div>

          <SheetClose className="mt-0 m-0">
            <Cross2Icon />
          </SheetClose>
        </SheetHeader>

        <div className="flex flex-col flex-1 space-y-4">
          <div className="flex flex-col px-4 space-y-4">
            <SheetTitle>Edit Model</SheetTitle>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)}>
                <div className="w-full flex flex-col space-y-4 text-sm">
                  <FormField
                    control={form.control}
                    name="logicalName"
                    render={({ field }) => (
                      <FormItem>
                        <div className="grid grid-cols-[128px_1fr] w-full h-6">
                          <FormLabel className="text-gray-500 font-medium text-sm">Name</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Model Name"
                              className="text-gray-900 font-medium h-min border-none shadow-none p-0 m-0"
                              {...field}
                            />
                          </FormControl>
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="physicalName"
                    render={({ field }) => (
                      <FormItem>
                        <div className="grid grid-cols-[128px_1fr] w-full h-6">
                          <FormLabel className="text-gray-500 font-medium text-sm">Identifier</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Model Identifier"
                              className="text-gray-900 font-medium h-min border-none shadow-none p-0 m-0"
                              pattern="^[a-z0-9]+(?:_[a-z0-9]+)*$"
                              {...field}
                              onChange={(event) => {
                                const value = event.target.value.replace(" ", "_");
                                field.onChange(
                                  slugify(value, {
                                    lower: true,
                                    remove: /[^a-z0-9_]/g,
                                    trim: true,
                                  })
                                );
                              }}
                            />
                          </FormControl>
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-[128px_1fr] w-full h-6 items-center">
                    <p className="text-gray-500 font-medium">Section</p>
                    <SectionSelect sections={sections} />
                    {/* <h2 className="text-primary-600 bg-primary-50 text-xs px-2 py-0.5 rounded font-medium w-min flex flex-row items-center justify-center">
                      BLOG
                    </h2> */}
                  </div>

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <div className="grid grid-cols-[128px_1fr] w-full h-full">
                          <FormLabel className="text-gray-500 font-medium text-sm">Description</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Model Description"
                              className="text-gray-900 font-medium resize-none"
                              {...field}
                            />
                          </FormControl>
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </form>
            </Form>
          </div>

          <Separator />

          <div className="flex flex-col px-4 space-y-4">
            <h3 className="text-xs font-semibold">FIELDS</h3>

            <div className="flex flex-col space-y-6">
              {model?.fields &&
                model.fields.length > 0 &&
                model.fields
                  .sort((a, b) => a.id - b.id)
                  .map((field) => (
                    <div key={field.id} className="grid grid-cols-[auto_1fr_auto] items-center gap-x-4">
                      <div className="size-8 bg-gray-50 flex justify-center items-center rounded-md">
                        {fieldData[field.type].getIcon()}
                      </div>

                      <div className="flex flex-row space-x-2 items-baseline">
                        <h2 className="text-gray-700 font-medium text-sm">{field.logicalName}</h2>
                        <p className="text-gray-500 font-medium text-xs">#{field.physicalName}</p>
                      </div>

                      <div className="text-gray-700 bg-gray-50 text-xs px-2 py-0.5 rounded font-medium w-min flex flex-row items-center justify-center">
                        {fieldData[field.type].label}
                      </div>
                    </div>
                  ))}
            </div>
          </div>
        </div>

        <SheetFooter className="px-4 py-4 border-t border-t-gray-200">
          <Button size="sm" variant="ghost">
            Cancel
          </Button>

          <Button type="submit" size="sm" className="space-x-1">
            <CheckIcon />
            <span>Save</span>
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
