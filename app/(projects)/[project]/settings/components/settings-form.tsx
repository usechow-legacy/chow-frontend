"use client";
import { updateProject } from "@/actions/projects.actions";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import Spinner from "@/components/ui/spinner";
import { Project } from "@/lib/entities/project.entity";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const formSchema = z.object({
  logicalName: z.string().min(3).max(50),
  physicalName: z.string().min(3).max(50),
});

export function SettingsForm({ project }: { project: Project }) {
  const [pending, setPending] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      logicalName: project.logicalName,
      physicalName: project.physicalName,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setPending(true);
    const response = await updateProject(values.physicalName, values.logicalName);
    if (response.success) {
      form.reset();
    }
    setPending(false);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="flex flex-row space-x-2">
          <FormField
            control={form.control}
            name="logicalName"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input placeholder="shadcn" {...field} />
                </FormControl>
                <FormDescription>Project public display name.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="physicalName"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel>Identifier</FormLabel>
                <FormControl>
                  <Input placeholder="Identifier" disabled {...field} />
                </FormControl>
                <FormDescription>Project identifier cannot be updated.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex items-center justify-end w-full">
            <Button type="submit" size="sm">
              {pending ? <Spinner /> : "Save"}
            </Button>
          </div>
        </div>
      </form>
    </Form>
  );
}
