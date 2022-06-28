import type { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import dayjs from "dayjs";
import { AddSquare, Filter, Link, Setting } from "iconsax-react";
import { generateApiLink } from "~/constants";
import type { ModelType } from "~/interfaces/models/model";
import { requireUserTokenAndPayload } from "~/utils/session.server";

export const loader: LoaderFunction = async ({ request, params }) => {
  const { token } = await requireUserTokenAndPayload(request);

  const modelResponse = await fetch(
    generateApiLink(`/models/${params.projectId}/${params.modelSlug}`),
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const model: ModelType = await modelResponse.json();

  return model;
};

export default function ModelPage() {
  const model: ModelType = useLoaderData();

  return (
    <div className="w-full h-full bg-neutral-50">
      <div className="w-full px-4 py-4 space-y-2 bg-white">
        <div className="flex flex-row items-center justify-between w-full">
          <h1 className="text-2xl font-medium">
            {model.logical_name}
            <span className="text-xl text-neutral-400">
              #{model.physical_name}
            </span>
          </h1>
          <div className="flex flex-row space-x-6">
            <Filter />
            <Setting />
            <AddSquare />
          </div>
        </div>
        <p>{model.description}</p>
      </div>
      <div className="flex flex-col w-full">
        <div className="grid grid-cols-5 pt-4 pb-2 bg-white border-b">
          <p className="px-4 text-xs font-semibold uppercase text-neutral-400">
            Nome logico
          </p>
          <p className="px-4 text-xs font-semibold uppercase text-neutral-400">
            Nome fisico
          </p>
          <p className="px-4 text-xs font-semibold uppercase text-neutral-400">
            Tipo dato
          </p>
          <p className="px-4 text-xs font-semibold uppercase text-neutral-400">
            Data aggiornamento
          </p>
          <p className="px-4 text-xs font-semibold uppercase text-neutral-400">
            Data creazione
          </p>
        </div>
        {model.fields.map((field) => (
          <div
            key={field.id}
            className="grid grid-cols-5 py-4 border-b cursor-pointer hover:bg-neutral-100"
          >
            <p className="px-4">{field.logical_name}</p>
            <p className="px-4">{field.physical_name}</p>
            <p className="px-4">string</p>
            <p className="px-4">
              {dayjs(field.updated_at).format("DD MMM YYYY")}
            </p>
            <p className="px-4">
              {dayjs(field.created_at).format("DD MMM YYYY")}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
