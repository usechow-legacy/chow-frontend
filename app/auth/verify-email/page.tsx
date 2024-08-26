"use client";
export const dynamic = "force-dynamic";

import { sendVerifyEmail, verifyEmail } from "@/actions/auth.actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { use, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const formSchema = z.object({
  email: z.string().email(),
  code: z.string().min(6),
});

export default function VerifyEmail() {
  const searchParams = useSearchParams();

  const [pending, setPending] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: useSearchParams().get("email") || "",
      code: useSearchParams().get("code") || "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setPending(true);

    const response = await verifyEmail({
      email: values.email,
      code: values.code,
    });

    if (response && !response.success) {
      form.setError("root", {
        message: "An error has occured, try again later.",
      });
    }

    setPending(false);
  };

  const sendVerificationEmail = async () => {
    await sendVerifyEmail({ email: form.getValues("email") });
  };

  return (
    <div className="flex flex-row items-center justify-center w-full h-screen gap-x-2">
      <Card className="w-full max-w-md p-2">
        <CardHeader>
          <CardTitle className="text-2xl font-medium">Verify your account</CardTitle>
          <CardDescription className="w-4/5 font-normal">We sent a code to your email address.</CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="code"
                render={({ field }) => (
                  <FormItem className="">
                    <FormLabel>Verification Code</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="000000"
                        type="text"
                        {...field}
                        onChange={(event) => {
                          /*const pattern = new RegExp("^[0-9]*$");
                          if (event.target.value.length > 6 || !pattern.test(event.target.value)) {
                            return;
                          }
                          */
                          form.setValue("code", event.target.value);
                        }}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            </CardContent>

            <CardFooter className="flex flex-col space-y-4">
              <Button className="flex flex-row items-center justify-center w-full" type="submit">
                Verify your account
              </Button>

              <span className="text-sm text-muted-foreground">
                Need a new code?{" "}
                <p
                  onClick={() => sendVerificationEmail()}
                  className="inline underline transition-colors cursor-pointer hover:text-black"
                >
                  Resend email
                </p>
              </span>
            </CardFooter>
          </form>
        </Form>
      </Card>
    </div>
  );
}
