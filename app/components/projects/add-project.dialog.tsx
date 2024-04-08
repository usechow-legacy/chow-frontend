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
    value: "price_1P3LzXBrj2FN5N88Wz7PhiUu",
    label: "Basic",
    price: "€ 29,90",
    description: "Perfetto per avviare un nuovo progetto.",
  },
  {
    value: "price_1P3M0KBrj2FN5N88gBGGaNWS",
    label: "Professional",
    price: "€ 59,90",
    description: "Pensato per progetti che richiedono molte risorse.",
  },
  {
    value: "price_1P3M1EBrj2FN5N88wuniiOsY",
    label: "Enterprise",
    price: "€ 139,90",
    description: "Per progetti di grandi dimensioni.",
  },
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
    body.append("price_id", values.plan);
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
        <Button>Crea un progetto</Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Crea un progetto</DialogTitle>
          <DialogDescription>Inserisci le informazioni per inserire un progetto</DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="logicalName"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>Nome</FormLabel>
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
                  <FormLabel>Identificatore</FormLabel>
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
                  <FormDescription>Identificatore del progetto, viene generato in automatico</FormDescription>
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
                  <FormLabel>Piano di abbonamento</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleziona un piano di abbonamento" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {plans.map((plan) => (
                        <SelectItem key={plan.value} value={plan.value}>
                          <div className="flex flex-row items-center justify-between w-full space-x-2">
                            <Paragraph>{plan.label}</Paragraph>
                            <Muted>{plan.price}</Muted>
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
                  Annulla
                </Button>
              </DialogClose>
              <Button type="submit">{loading ? <Spinner /> : "Crea progetto"}</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
