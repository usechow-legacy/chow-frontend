import { useEffect, useState } from "react";
import { useFetcher } from "@remix-run/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { PlusIcon, ReloadIcon } from "@radix-ui/react-icons";
import { useForm } from "react-hook-form";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";
import useProjectState from "~/store/project.store";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "../ui/input";
import slugify from "slugify";
import { generateRandomSmallHash } from "~/utils";
import Spinner from "../core/spinner";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import Actions from "~/constants/actions.constants";
import { AddProjectSchemaType, addProjectSchema } from "~/schemas/project.schema";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Muted, Paragraph } from "../typography";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Label } from "../ui/label";
import constants from "~/constants";
import PaymentForm from "./payment-form";
import { ServiceResponse } from "~/interfaces/core.type";
import { CreatePaymentIntentResponse } from "~/services/payments.service";

const stripePromise = loadStripe(constants.payments.publicKey);

const plans = [
  { id: 1, value: "basic", label: "Basic", price: "€ 19,90" },
  { id: 2, value: "professional", label: "Professional", price: "€ 39,90" },
  { id: 3, value: "enterprise", label: "Enterprise", price: "€ 89,90" },
];

export default function AddProjectDialog() {
  const projects = useFetcher();
  const payments = useFetcher();
  const { projectDialogState } = useProjectState((state) => state);
  const [paymentDialogIsOpen, setPaymentDialogIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [clientSecret, setClientSecret] = useState("");

  const form = useForm<AddProjectSchemaType>({
    resolver: zodResolver(addProjectSchema),
    defaultValues: {
      logicalName: "",
      physicalName: "",
      logo: undefined,
      plan: plans[0].value as AddProjectSchemaType["plan"],
    },
  });

  function onSubmit(values: AddProjectSchemaType) {
    payments.load("/api/payments/prod_PnnHpkuXOruyfz");
    setPaymentDialogIsOpen(true);

    // const body = new FormData();
    // body.append("logical_name", values.logicalName);
    // body.append("physical_name", values.physicalName);
    // body.append("logo", values.logo.item(0) as File);
    // body.append("action", Actions.ADD_PROJECT);

    // projects.submit(body, {
    //   method: "POST",
    //   encType: "multipart/form-data",
    // });
  }

  const logicalName = form.watch("logicalName");
  const logoRef = form.register("logo");

  useEffect(() => {
    if (logicalName) {
      form.setValue("physicalName", slugify(logicalName.toLowerCase(), "_"));
    }
  }, [logicalName]);

  useEffect(() => {
    const response = projects.data as { success: boolean; data: { [key: string]: string } };

    if (response?.data) {
      if (response.success) {
        projectDialogState.setIsOpen(false);
        form.reset();
      } else {
        Object.keys(response.data).forEach((key) => {
          form.setError(key as "logicalName" | "physicalName" | "logo" | "root", {
            message: response.data[key],
          });
        });
      }
    }

    setLoading(projects.state === "submitting" || projects.state === "loading");
  }, [projects]);

  useEffect(() => {
    setClientSecret("");

    if (payments.state === "idle") {
      const response = payments.data as ServiceResponse<CreatePaymentIntentResponse>;
      console.log(response);

      if (response && response.success) {
        setClientSecret(response.data.client_secret);
      }
    }
  }, [payments]);

  useEffect(() => {
    console.log({ clientSecret });
  }, [clientSecret]);

  return (
    <Dialog
      open={projectDialogState.isOpen}
      onOpenChange={(isOpen) => {
        projectDialogState.setIsOpen(isOpen);
        form.reset();
      }}
    >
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
                  <FormLabel>Email</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a verified email to display" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="">
                      {plans.map((plan) => (
                        <SelectItem key={plan.id} value={plan.value}>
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
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  projectDialogState.setIsOpen(false);
                  form.reset();
                }}
              >
                Annulla
              </Button>

              <Dialog open={paymentDialogIsOpen} onOpenChange={() => setPaymentDialogIsOpen(false)}>
                <Button type="submit">Avanti</Button>

                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Are you absolutely sure?</DialogTitle>
                    <DialogDescription>
                      This action cannot be undone. This will permanently delete your account and remove your data from
                      our servers.
                    </DialogDescription>
                  </DialogHeader>
                  {clientSecret && (
                    <Elements
                      stripe={stripePromise}
                      options={{
                        clientSecret,
                      }}
                    >
                      <PaymentForm />
                    </Elements>
                  )}

                  {/* <RadioGroup defaultValue="card" className="grid grid-cols-3 gap-4">
                    <div>
                      <RadioGroupItem value="card" id="card" className="sr-only peer" aria-label="Card" />
                      <Label
                        htmlFor="card"
                        className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-transparent p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          className="w-6 h-6 mb-3"
                        >
                          <rect width="20" height="14" x="2" y="5" rx="2" />
                          <path d="M2 10h20" />
                        </svg>
                        Card
                      </Label>
                    </div>

                    <div>
                      <RadioGroupItem value="paypal" id="paypal" className="sr-only peer" aria-label="Paypal" />
                      <Label
                        htmlFor="paypal"
                        className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-transparent p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                      >
                        <PlusIcon className="w-6 h-6 mb-3" />
                        Paypal
                      </Label>
                    </div>

                    <div>
                      <RadioGroupItem value="apple" id="apple" className="sr-only peer" aria-label="Apple" />
                      <Label
                        htmlFor="apple"
                        className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-transparent p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                      >
                        <PlusIcon className="w-6 h-6 mb-3" />
                        Apple
                      </Label>
                    </div>
                  </RadioGroup>
                  <div className="grid gap-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" placeholder="First Last" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="city">City</Label>
                    <Input id="city" placeholder="" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="number">Card number</Label>
                    <Input id="number" placeholder="" />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="month">Expires</Label>
                      <Select>
                        <SelectTrigger id="month" aria-label="Month">
                          <SelectValue placeholder="Month" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">January</SelectItem>
                          <SelectItem value="2">February</SelectItem>
                          <SelectItem value="3">March</SelectItem>
                          <SelectItem value="4">April</SelectItem>
                          <SelectItem value="5">May</SelectItem>
                          <SelectItem value="6">June</SelectItem>
                          <SelectItem value="7">July</SelectItem>
                          <SelectItem value="8">August</SelectItem>
                          <SelectItem value="9">September</SelectItem>
                          <SelectItem value="10">October</SelectItem>
                          <SelectItem value="11">November</SelectItem>
                          <SelectItem value="12">December</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="year">Year</Label>
                      <Select>
                        <SelectTrigger id="year" aria-label="Year">
                          <SelectValue placeholder="Year" />
                        </SelectTrigger>
                        <SelectContent>
                          {Array.from({ length: 10 }, (_, i) => (
                            <SelectItem key={i} value={`${new Date().getFullYear() + i}`}>
                              {new Date().getFullYear() + i}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="cvc">CVC</Label>
                      <Input id="cvc" placeholder="CVC" />
                    </div>
                  </div> */}

                  <DialogFooter>
                    <Button type="button" variant="outline" onClick={() => setPaymentDialogIsOpen(false)}>
                      Annulla
                    </Button>
                    <Button type="submit">Paga</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
