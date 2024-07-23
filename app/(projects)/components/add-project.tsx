"use client";

import { addProject } from "@/actions/projects.actions";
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
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Spinner from "@/components/ui/spinner";
import { regex } from "@/lib/constants";
import { Plan } from "@/lib/entities/plan.entity";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import slugify from "slugify";
import { z } from "zod";

const formSchema = z.object({
  logicalName: z
    .string()
    .min(3, {
      message: "The name must contain at least 3 characters.",
    })
    .max(50, {
      message: "the name must contain at most 50 characters.",
    })
    .refine((value) => regex.alphanumeric.test(value), {
      message: "The name can contain only alphanumeric characters.",
    }),
  physicalName: z
    .string()
    .min(3, {
      message: "The name must contain at least 3 characters.",
    })
    .max(50, {
      message: "The name must contain at most 50 characters.",
    })
    .refine((value) => regex.slug.test(value), {
      message: "The name can contain only alphanumeric characters.",
    }),
  logo: z
    .custom<FileList>((value) => value instanceof FileList, {
      message: "Must select a file.",
    })
    .refine((value) => value.length > 0, {
      message: "Must select a file.",
    }),
  product: z
    .string({
      required_error: "Must select a plan.",
      invalid_type_error: "Must select a plan.",
    })
    .min(1, {
      message: "Must select a plan.",
    }),
});

export default function AddProject({
  children,
  plans,
}: {
  children: React.ReactNode;
  plans: Array<Plan>;
}) {
  const [pending, setPending] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      logicalName: "",
      physicalName: "",
      logo: undefined,
      product: undefined,
    },
  });

  const logicalName = form.watch("logicalName");
  const logoRef = form.register("logo");

  useEffect(() => {
    if (logicalName) {
      form.setValue("physicalName", slugify(logicalName.toLowerCase(), "_"));
      form.trigger("physicalName");
    }
  }, [form, logicalName]);

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setPending(true);
    const body = new FormData();
    body.append("logical_name", values.logicalName);
    body.append("physical_name", values.physicalName);
    body.append("logo", values.logo.item(0) as File);
    body.append("product", "free");

    const response = await addProject(body);

    if (!!response && !response.success && Array.isArray(response.errors)) {
      response.errors.forEach((error) => {
        form.setError(error.field, {
          message: error.message,
        });
      });
    }
    setPending(false);
  };

  return (
    <Dialog onOpenChange={() => form.reset()}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <Form {...form}>
          <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
            <input type="hidden" name="product" value="free" />

            <DialogHeader>
              <DialogTitle>Create project</DialogTitle>
              <DialogDescription>
                Fill the inputs to create a new project
              </DialogDescription>
            </DialogHeader>

            <FormField
              control={form.control}
              name="logicalName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Project Name</FormLabel>
                  <FormControl>
                    <Input placeholder="ACME Project" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="physicalName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Project Identifier</FormLabel>
                  <FormControl>
                    <Input placeholder="acme_project" {...field} disabled />
                  </FormControl>
                  <FormDescription>
                    Project identifier, automatically generated
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="logo"
              render={() => (
                <FormItem>
                  <FormLabel>Logo</FormLabel>
                  <FormControl>
                    <Input type="file" {...logoRef} />
                  </FormControl>
                  <FormMessage>
                    {form.formState.errors.root?.message}
                  </FormMessage>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="product"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Subscription plan</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose a plan" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {plans.map((plan) => (
                        <SelectItem
                          key={plan.id}
                          value={plan.id.toString()}
                          disabled={!plan.active}
                        >
                          <div className="flex flex-row items-center justify-between w-full space-x-2">
                            <p>{plan.name}</p>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter className="flex flex-row justify-end space-x-2">
              <DialogClose asChild>
                <Button size="sm" variant="outline">
                  Cancel
                </Button>
              </DialogClose>

              <Button type="submit" size="sm">
                {pending ? <Spinner /> : <p>Create project</p>}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
