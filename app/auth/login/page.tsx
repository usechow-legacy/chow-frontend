"use client";

import { login } from "@/actions/auth.actions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const formSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export default function Login() {
  const [pending, setPending] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setPending(true);
    const response = await login({
      email: values.email,
      password: values.password,
    });

    if (response && !response.success) {
      form.setError("root", {
        message:
          response.errors?.root || "An error has occured, try again later.",
      });
    }

    setPending(false);
  }

  return (
    <div className="flex flex-row items-center justify-center w-full h-screen">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl font-medium">Log In</CardTitle>
          <CardDescription>
            Hello! Welcome back! Please log in to continue.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-2">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="example@example.com"
                        type="email"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="password"
                        type="password"
                        {...field}
                      />
                    </FormControl>

                    <div className="flex flex-row justify-end w-full">
                      <Link
                        href="/auth/forgot-password"
                        className="text-sm underline transition-colors text-muted-foreground hover:text-black"
                      >
                        Forgot Password?
                      </Link>
                    </div>

                    <FormMessage />
                  </FormItem>
                )}
              />
              {form?.formState?.errors?.root?.message && (
                <FormMessage>{form.formState.errors.root?.message}</FormMessage>
              )}
            </CardContent>
            <CardFooter className="flex flex-col space-y-4">
              <Button
                className="flex flex-row items-center justify-center w-full"
                type="submit"
                disabled={pending}
              >
                {pending ? (
                  <div
                    className="animate-spin inline-block size-4 border-[2px] border-current border-t-transparent text-white rounded-full dark:text-zinc-900"
                    role="status"
                    aria-label="loading"
                  >
                    <span className="sr-only">Loading...</span>
                  </div>
                ) : (
                  "Log In"
                )}
              </Button>

              <p className="text-sm text-muted-foreground">
                Don&apos;t have an account?{" "}
                <Link
                  href="/auth/signup"
                  className="underline transition-colors hover:text-black"
                >
                  Sign Up
                </Link>
              </p>
            </CardFooter>
          </form>
        </Form>
      </Card>
    </div>
  );
}
