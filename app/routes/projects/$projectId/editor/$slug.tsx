import type { LoaderFunction } from "@remix-run/node";
import { json } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";

type LoaderType = {
  slug: string;
};

export const loader: LoaderFunction = async ({ request, params }) => {
  const slug = params.slug as string;

  return json<LoaderType>({ slug });
};

export default function Model() {
  const { slug } = useLoaderData<LoaderType>();

  return <div className="flex flex-row w-full h-full">{slug}</div>;
}
