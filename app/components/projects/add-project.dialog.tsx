import { useEffect, useState } from "react";
import { useFetcher } from "@remix-run/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { ReloadIcon } from "@radix-ui/react-icons";
import { useForm } from "react-hook-form";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "../ui/input";
import slugify from "slugify";
import { generateRandomSmallHash } from "~/utils";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { AddProjectSchemaType, addProjectSchema } from "~/schemas/project.schema";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Muted, Paragraph } from "../typography";
import Actions from "~/constants/actions.constants";
import Spinner from "../ui/spinner";

const plans = [
  {
      "id": 1,
      "name": "Free",
      "stripe_id": "",
      "requests": 100000,
      "storage": 512,
      "seats": 1,
      "roles": 1,
      "transactional_emails": 100,
      "active": true,
      "overages": false,
      "created_at": "2024-05-27T10:05:33.317Z",
      "updated_at": "2024-05-27T10:05:33.317Z"
  },
  {
      "id": 2,
      "name": "Basic",
      "stripe_id": "prod_Pt8GrFN71Hbooz",
      "requests": 250000,
      "storage": 1024,
      "seats": 3,
      "roles": 3,
      "transactional_emails": 500,
      "active": false,
      "overages": true,
      "created_at": "2024-05-27T10:05:33.317Z",
      "updated_at": "2024-05-27T10:05:33.317Z"
  },
  {
      "id": 3,
      "name": "Professional",
      "stripe_id": "prod_Pt8Gpk9ZfPQydm",
      "requests": 1000000,
      "storage": 5120,
      "seats": 5,
      "roles": 3,
      "transactional_emails": 1000,
      "active": false,
      "overages": true,
      "created_at": "2024-05-27T10:05:33.317Z",
      "updated_at": "2024-05-27T10:05:33.317Z"
  },
  {
      "id": 4,
      "name": "Premium",
      "stripe_id": "prod_Pt8HDhDamTy1Cg",
      "requests": 10000000,
      "storage": 25625,
      "seats": 10,
      "roles": 3,
      "transactional_emails": 5000,
      "active": false,
      "overages": true,
      "created_at": "2024-05-27T10:05:33.317Z",
      "updated_at": "2024-05-27T10:05:33.317Z"
  }
];

export default function AddProjectDialog() {
  const projects = useFetcher();
  const payments = useFetcher();
  const [loading, setLoading] = useState(false);

  const form = useForm<AddProjectSchemaType>({
    resolver: zodResolver(addProjectSchema),
    defaultValues: {
      logicalName: "",
      physicalName: "",
      logo: undefined,
      plan: undefined,
    },
  });

  function onSubmit(values: AddProjectSchemaType) {
    setLoading(true);
    const body = new FormData();
    body.append("logical_name", values.logicalName);
    body.append("physical_name", values.physicalName);
    body.append("logo", values.logo.item(0) as File);
    body.append("action", Actions.ADD_PROJECT);
    body.append("product", plans.find(plan => plan.id === Number.parseInt(values.plan))?.stripe_id as string || "");
    projects.submit(body, {
      method: "POST",
      encType: "multipart/form-data",
    });
  }

  const logicalName = form.watch("logicalName");
  const physicalName = form.watch("physicalName");
  const logoRef = form.register("logo");
  const plan = form.watch("plan");

  useEffect(() => {
    if (logicalName) {
      form.setValue("physicalName", slugify(logicalName.toLowerCase(), "_"));
    }
  }, [logicalName]);

  useEffect(() => {
    const response = projects.data as { success: boolean; data: { [key: string]: string } };

    if (response?.data) {
      if (response.success) {
        payments.load(`/api/${physicalName}/payments/${plan}`);
      } else {
        setLoading(false);
        Object.keys(response.data).forEach((key) => {
          form.setError(key as "logicalName" | "physicalName" | "logo" | "root", {
            message: response.data[key],
          });
        });
      }
    }
  }, [projects]);

  return (
    <Dialog
      onOpenChange={() => {
        form.reset();
      }}
    >
      <DialogTrigger asChild>
        <Button>Create project</Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create project</DialogTitle>
          <DialogDescription>Fill the inputs to create a new project</DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="logicalName"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>Name</FormLabel>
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
                <FormItem className="w-full">
                  <FormLabel>Identifier</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input className="pr-9" placeholder="acme_project" disabled {...field} />

                      <ReloadIcon
                        className="absolute right-0 top-0 m-2.5 h-4 w-4 text-muted-foreground cursor-pointer"
                        onClick={() => {
                          if (logicalName === "") return;
                          form.setValue(
                            "physicalName",
                            slugify(`${logicalName.toLowerCase()}_${generateRandomSmallHash()}`, "_"),
                          );
                        }}
                      />
                    </div>
                  </FormControl>
                  <FormDescription>Project identifier, automatically generated</FormDescription>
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
                  <FormMessage>{form.formState.errors.root?.message}</FormMessage>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="plan"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Subscription plan</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose a plan" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {plans.map((plan) => (
                        <SelectItem key={plan.id} value={plan.id.toString()} disabled={!plan.active}>
                          <div className="flex flex-row items-center justify-between w-full space-x-2">
                            <Paragraph>{plan.name}</Paragraph>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter className="mt-4">
              <DialogClose asChild>
                <Button type="button" variant="outline">
                  Cancel
                </Button>
              </DialogClose>
              <Button type="submit">{loading ? <Spinner /> : "Create project"}</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
