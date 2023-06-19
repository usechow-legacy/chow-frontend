import type { ActionFunction, LoaderFunction } from "@remix-run/node";
import { redirect } from "@remix-run/node";
import { useFetcher, useSearchParams } from "@remix-run/react";
import { useEffect } from "react";
import { acceptInvite } from "~/services/projects.service";
import { getAccessTokenAndPayload } from "~/utils/session.server";

export const loader: LoaderFunction = async ({ request, params }) => {
  const token = new URL(request.url).searchParams.get("token");
  await getAccessTokenAndPayload(request, `/join?token=${token}`);
  return {};
};

export const action: ActionFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const body = await request.formData();
  const code = body.get("code") as string;
  await acceptInvite({ token: accessToken, code });
  return redirect("/projects");
};

export default function Index() {
  const [searchParams] = useSearchParams();
  const fetcher = useFetcher();

  useEffect(() => {
    if (searchParams) {
      const code = searchParams.get("token");
      if (code) {
        fetcher.submit(
          {
            code,
          },
          {
            method: "POST",
            action: "/join",
          }
        );
      }
    }
  }, [searchParams]);

  return (
    <div className="flex w-full h-screen justify-center items-center">
      Stiamo elaborando la tua richiesta.
    </div>
  );
}
