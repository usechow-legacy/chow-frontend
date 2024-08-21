"use client";

import { forgotPassword } from "@/actions/auth.actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import Spinner from "@/components/ui/spinner";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeftIcon } from "@radix-ui/react-icons";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const formSchema = z.object({
  email: z.string().email(),
});

export default function ForgotPassword() {
  const [pending, setPending] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setPending(true);
    const response = await forgotPassword({ email: values.email });
    if (response && !response.success) {
      form.setError("root", {
        message: "An error has occured, try again later.",
      });
    }
    setPending(false);
  }

  return (
    <div className="flex flex-row items-center justify-center w-full h-screen">
      <Card className="w-full max-w-md p-2">
        <CardHeader>
          <CardTitle className="text-2xl font-medium">Forgot password</CardTitle>
          <CardDescription>Please enter your email, we&apos;ll send a link to reset your password.</CardDescription>
        </CardHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="">
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="example@example.com" type="email" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter className="flex flex-col space-y-4">
              <Button className="flex flex-row items-center justify-center w-full" type="submit" disabled={pending}>
                {pending ? <Spinner /> : "Send Email"}
              </Button>
              <Link href="/auth/login" className="transition-colors hover:text-black text-gray-500">
                <ArrowLeftIcon className="inline" /> Back to login
              </Link>
            </CardFooter>
          </form>
        </Form>
      </Card>
    </div>
  );
}
