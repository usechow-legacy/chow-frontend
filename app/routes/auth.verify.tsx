import type { ActionFunction, LoaderFunction, MetaFunction } from "@remix-run/node";
import { defer, json, redirect } from "@remix-run/node";
import { Await, useFetcher, useLoaderData, useNavigate, useSearchParams } from "@remix-run/react";
import { Suspense, useEffect, useState } from "react";
import Spinner from "~/components/ui/spinner";
import { useToast } from "~/components/ui/use-toast";
import { ServiceResponse } from "~/interfaces/core.type";
import sendVerificationEmail from "~/services/auth/sendVerificationEmail.service";
import verifyAccount from "~/services/auth/verifyAccount.service";
import { createUserSession, redirectIfLogged } from "~/utils/session.server";

export const meta: MetaFunction = () => [
  {
    title: "Verifica il tuo account | Chow",
  },
];

export const loader: LoaderFunction = async ({ request }) => {
  await redirectIfLogged(request);
  const code = new URL(request.url).searchParams.get("code") as string;
  const email = new URL(request.url).searchParams.get("email") as string;

  const response = verifyAccount({ code, email });
  return defer({
    email,
    response,
  });
};

export const action: ActionFunction = async ({ request }) => {
  const body = (await request.json()) as Record<string, string>;
  console.log(body);

  switch (body.action) {
    case "redirect":
      return createUserSession(body.accessToken, body.refreshToken, "/");

    case "resend_code":
      return sendVerificationEmail({ email: body.email });

    default:
      throw new Error("Invalid action");
  }
};

export default function VerifyAccount() {
  const { toast } = useToast();
  const fetcher = useFetcher();
  const { email, response }: { email: string; response: Promise<ServiceResponse<never | Record<string, string>>> } =
    useLoaderData<typeof loader>();

  return (
    <div className="flex items-center justify-center w-full h-full">
      <Suspense fallback={<Spinner variant="secondary" />}>
        <Await resolve={response}>
          {(response) => {
            if (response.success) {
              console.log(response);
              return (
                <Loading
                  accessToken={response.data.accessToken}
                  refreshToken={response.data.refreshToken}
                  email={email}
                />
              );
            }

            return (
              <p className="max-w-lg text-center text-muted-foreground">
                The verification link you have used is either invalid or has expired. Please check the link and try
                again, or{" "}
                <span
                  className="underline transition-colors cursor-pointer hover:text-black"
                  onClick={() => {
                    fetcher.submit({ email, action: "resend_code" }, { method: "POST", encType: "application/json" });
                    toast({
                      title: "Verification code sent",
                      description: "We have sent you a new verification code. Please check your email.",
                    });
                  }}
                >
                  click here
                </span>{" "}
                to request a new one.
              </p>
            );
          }}
        </Await>
      </Suspense>
    </div>
  );
}

function Loading({ accessToken, refreshToken, email }: { accessToken: string; refreshToken: string; email: string }) {
  const fetcher = useFetcher();
  useEffect(() => {
    if (accessToken && refreshToken && email) {
      fetcher.submit(
        { accessToken, refreshToken, email, action: "redirect" },
        { method: "POST", encType: "application/json" },
      );
    }
  }, []);

  return (
    <div className="flex items-center justify-center w-full h-full">
      <Spinner variant="secondary" />
    </div>
  );
}
