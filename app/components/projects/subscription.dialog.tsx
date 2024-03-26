import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "~/components/ui/dialog";
import { Button } from "~/components/ui/button";
import { RadioGroup, RadioGroupItem } from "~/components/ui/radio-group";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Heading, Muted } from "../typography";
import { useFetcher } from "@remix-run/react";

const formSchema = z.object({
  plan: z.string({ required_error: "Seleziona un piano", invalid_type_error: "Seleziona un piano" }).min(1, {
    message: "Seleziona un piano",
  }),
});

const plans = [
  {
    id: 1,
    value: "price_1OyfP5LVEJ0IIupiQ33zmyJl",
    label: "Basic",
    price: "€ 29,90",
    description: "Perfetto per avviare un nuovo progetto.",
  },
  {
    id: 2,
    value: "price_1OyfPwLVEJ0IIupidSw3EMS4",
    label: "Professional",
    price: "€ 59,90",
    description: "Pensato per progetti che richiedono molte risorse.",
  },
  {
    id: 3,
    value: "price_1OyfQaLVEJ0IIupijopJYG0Y",
    label: "Enterprise",
    price: "€ 139,90",
    description: "Per progetti di grandi dimensioni.",
  },
];

export default function SubscriptionDialog() {
  const payments = useFetcher();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      plan: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    payments.load(`/api/payments/${values.plan}`);
  }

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
          <DialogTitle>Seleziona un piano</DialogTitle>
          <DialogDescription>Seleziona un piano di abbonamento per creare un progetto.</DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="plan"
              render={({ field }) => (
                <FormItem className="space-y-0">
                  <FormLabel>Seleziona un piano</FormLabel>
                  <FormControl>
                    <RadioGroup onValueChange={field.onChange} className="flex flex-col">
                      {plans.map((plan) => (
                        <FormItem key={plan.id} className="flex items-center">
                          <FormControl>
                            <RadioGroupItem value={plan.value} className="sr-only peer" />
                          </FormControl>
                          <FormLabel className="flex flex-col w-full rounded-md border-2 border-muted bg-popover hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                            <div className="flex flex-col p-4 space-y-1 text-foreground">
                              <div className="flex flex-row items-center justify-between">
                                <Heading>{plan.label}</Heading>
                                <Muted> {plan.price}</Muted>
                              </div>

                              <FormDescription>{plan.description}</FormDescription>
                            </div>
                          </FormLabel>
                        </FormItem>
                      ))}
                    </RadioGroup>
                  </FormControl>
                  <FormMessage className="pt-2" />
                </FormItem>
              )}
            />

            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="outline">
                  Annulla
                </Button>
              </DialogClose>
              <Button type="submit">Conferma</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
