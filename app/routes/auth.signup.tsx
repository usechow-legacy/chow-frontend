import type { ActionFunction, LoaderFunction, MetaFunction } from "@remix-run/node";
import { redirect } from "@remix-run/node";
import {
  Link,
  useActionData,
  useFetcher,
  useLoaderData,
  useNavigation,
  useParams,
  useSearchParams,
} from "@remix-run/react";
import { routes } from "~/constants";
import type { FieldErrors } from "~/interfaces/auth/fieldErrors";
import getRedirectUrl from "~/utils/getRedirectUrl";
import { getSessionTokens, signup, type SignupType } from "~/utils/session.server";
import { Button } from "~/components/ui/button";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "~/components/ui/form";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "~/components/ui/card";
import { Input } from "~/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Separator } from "~/components/ui/separator";
import { useEffect } from "react";
import { ServiceResponse } from "~/interfaces/core.type";
import { useToast } from "~/components/ui/use-toast";

/*
 * TODO:
 * 1. get code and email from url params.
 * 2. Update form submission.
 * 3. Add laoder.
 * 4. Show server errors: email already exists, code is invalid, etc.
 */

const formSchema = z.object({
  code: z.string().length(6, "Enter a valid 6-digit code"),
  firstname: z
    .string()
    .min(2, "First name must be at least 2 characters.")
    .max(50, "First name must be at most 50 characters."),
  lastname: z
    .string()
    .min(2, "Last name must be at least 2 charaters.")
    .max(50, "Last name must be at most 50 characters."),
  email: z.string().email("Enter a valid email address."),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters.")
    .max(50, "Password must be at most 50 characters."),
});

type LoaderData = { redirectTo?: string };

type ActionData = {
  formError?: string;
  fieldErrors?: FieldErrors;
  fields?: {
    firstname?: string;
    lastname?: string;
    username?: string;
    email?: string;
    password?: string;
  };
};

export const meta: MetaFunction = () => [
  {
    title: "Signup | Chow",
  },
];

export const loader: LoaderFunction = async ({ request }) => {
  const token = await getSessionTokens(request);

  if (token) {
    return redirect("/");
  }

  const url = new URL(request.url);
  const redirectTo = url.searchParams.get("redirectTo");

  return { redirectTo: redirectTo };
};

export const action: ActionFunction = async ({ request }) => {
  const body = (await request.json()) as SignupType;
  return signup(body);
};

export default function Signup() {
  const [searchParams] = useSearchParams();
  const loaderData = useLoaderData<LoaderData>();
  const fetcher = useFetcher();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      code: "",
      firstname: "",
      lastname: "",
      email: "",
      password: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    fetcher.submit(values, {
      method: "POST",
      encType: "application/json",
    });
  }

  useEffect(() => {
    form.setValue("code", searchParams.get("code") ?? "");
    form.setValue("email", searchParams.get("email") ?? "");
  }, [searchParams]);

  useEffect(() => {
    if (fetcher && fetcher.data && fetcher.state === "idle") {
      const response = fetcher.data as ServiceResponse<Record<string, string>>;

      if (response.success) {
        toast({
          title: "Account created",
          description: "Please check your email to verify your account.",
        });
      } else {
        Object.keys(response.data).forEach((key) => {
          form.setError(key as "code" | "firstname" | "lastname" | "email" | "password" | "root", {
            message: response.data[key],
          });
        });
      }
    }
  }, [fetcher]);

  return (
    <div className="flex items-center justify-center h-full">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl font-medium">Sign Up</CardTitle>
          <CardDescription className="w-3/4">
            Chow is currently in closed beta, sign up with your invite code. To get early access{" "}
            <Link to={"https://usechow.com"} className="underline transition-colors hover:text-black">
              click here
            </Link>
            .
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="code"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Invite code</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Invite code"
                        {...field}
                        onChange={(event) => {
                          const pattern = new RegExp("^[0-9]*$");
                          if (event.target.value.length > 6 || !pattern.test(event.target.value)) {
                            return;
                          }

                          form.setValue("code", event.target.value);
                        }}
                      />
                    </FormControl>
                    <FormDescription>Please enter your invite code.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Separator />

              <div className="flex flex-row space-x-2">
                <FormField
                  control={form.control}
                  name="firstname"
                  render={({ field }) => (
                    <FormItem className="w-full">
                      <FormLabel>First name</FormLabel>
                      <FormControl>
                        <Input placeholder="John" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="lastname"
                  render={({ field }) => (
                    <FormItem className="w-full">
                      <FormLabel>Last name</FormLabel>
                      <FormControl>
                        <Input placeholder="Doe" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email address</FormLabel>
                    <FormControl>
                      <Input placeholder="john@doe.com" {...field} />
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
                      <Input type="password" placeholder="password" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full">
                Create account
              </Button>
            </form>
          </Form>
        </CardContent>
        <CardFooter className="flex flex-row items-center justify-center ">
          <p className="text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              to={getRedirectUrl(routes.auth.login, loaderData.redirectTo)}
              className="underline transition-colors hover:text-black"
            >
              Sign In!
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
