import type { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { createTable } from "@tanstack/react-table";
import dayjs from "dayjs";
import { generateApiLink } from "~/constants";
import { requireUserTokenAndPayload } from "~/utils/session.server";

export const loader: LoaderFunction = async ({ request, params }) => {
  const { token } = await requireUserTokenAndPayload(request);
  console.log({ params });

  const modelResponse = await fetch(
    generateApiLink(`/models/${params.projectId}/${params.contentSlug}`),
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  const model = await modelResponse.json();

  const contentResponse = await fetch(
    generateApiLink(`/content/${params.projectId}/${params.contentSlug}`),
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  const content = await contentResponse.json();

  return { content, model };
};

export default function ContentEditor() {
  const { content, model } = useLoaderData();

  return (
    <div className="w-full h-full bg-white">
      <div className="w-full px-4 py-4 space-y-2 bg-white">
        <div className="flex flex-row items-center justify-between w-full">
          <h1 className="text-2xl font-medium">
            {model.logical_name}
            <span className="text-xl text-neutral-400">
              #{model.physical_name}
            </span>
          </h1>
        </div>
        <p>{model.description}</p>
      </div>
      <div className="flex flex-col w-full">
        <div className={`grid grid-cols-8 pt-4 pb-2 bg-white border-b`}>
          {model.fields.map((field: any) => (
            <p key={field.id} className="px-4 text-sm">
              {field.logical_name}
            </p>
          ))}
        </div>
        {content.map((row: any) => (
          <div
            key={row.id}
            className="grid grid-cols-8 py-4 cursor-pointer hover:bg-neutral-50"
          >
            {model.fields.map((field: any) => (
              <p
                key={field.id}
                className="px-4 text-sm text-black text-opacity-70"
              >
                {row[field.physical_name]}
              </p>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
