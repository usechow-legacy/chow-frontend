"use client";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import Spinner from "@/components/ui/spinner";
import Link from "next/link";
import { ArrowLeftIcon } from "@radix-ui/react-icons";
import { resetPassword } from "@/actions/auth.actions";

const formSchema = z.object({
  code: z.string().min(6),
  password: z.string(),
  confirmPassword: z.string(),
});

export default function ResetPassword() {
  const searchParams = useSearchParams();

  const [pending, setPending] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      code: searchParams.get("code") || "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setPending(true);
    const response = await resetPassword({
      code: data.code,
      password: data.password,
      passwordConfirmation: data.confirmPassword,
    });
    if (response && !response.success) {
      form.setError("root", {
        message: "An error has occured, try again later.",
      });
    }
    setPending(false);
  };

  return (
    <div className="flex flex-row items-center justify-center w-full h-screen gap-x-2">
      <Card className="w-full max-w-md p-2">
        <CardHeader>
          <CardTitle className="text-2xl font-medium">Reset password</CardTitle>
          <CardDescription className="w-4/5 font-normal">Reset your account password.</CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem className="">
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input placeholder="password" type="password" {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem className="">
                    <FormLabel>Confirm password</FormLabel>
                    <FormControl>
                      <Input placeholder="password" type="password" {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter className="flex flex-col space-y-4">
              <Button className="flex flex-row items-center justify-center w-full" type="submit" disabled={pending}>
                {pending ? <Spinner /> : "Reset Password"}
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
