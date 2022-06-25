import type { LoaderFunction } from "@remix-run/node";
import { requireUserToken } from "~/utils/session.server";

export const loader: LoaderFunction = async ({ request }) => {
  const token = await requireUserToken(request);
  return token;
};

export default function Index() {
  return <div className="w-full h-full">Hello world!</div>;
}
