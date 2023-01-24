import type { LoaderFunction } from "@remix-run/node";
import { useLoaderData, useNavigate } from "@remix-run/react";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { AddSquare, Filter, Setting } from "iconsax-react";
import { buildApiLink } from "~/constants";
import type { FieldType } from "~/interfaces/models/field.type";
import type { ModelType } from "~/interfaces/models/model.type";
import type { ModelFieldType } from "~/interfaces/models/modelField";
import { getAccessTokenAndPayload } from "~/utils/session.server";

type ParamsType = {
  projectId: string;
  contentSlug: string;
};

type LoaderDataType = {
  content: { [key: string]: any }[];
  model: ModelType;
  params: ParamsType;
};

export const loader: LoaderFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);

  const modelResponse = await fetch(
    buildApiLink(`/models/${params.projectId}/${params.contentSlug}`),
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );
  const model = await modelResponse.json();

  const contentResponse = await fetch(
    buildApiLink(`/content/${params.projectId}/${params.contentSlug}`),
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );
  const content = await contentResponse.json();

  return { content, model, params };
};

export default function ContentEditor() {
  const { content, model, params } = useLoaderData<LoaderDataType>();
  const navigate = useNavigate();

  const columns = model.fields.map((field: FieldType) => ({
    accessorKey: field.physical_name,
    header: () => <>{field.logical_name}</>,
  }));

  const instance = useReactTable({
    columns,
    data: content,
    getCoreRowModel: getCoreRowModel(),
  });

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
          <div className="flex flex-row space-x-6">
            <Filter />
            <button
              onClick={() =>
                navigate(
                  `/projects/${params.projectId}/models/${params.contentSlug}`
                )
              }
            >
              <Setting />
            </button>
            <AddSquare />
          </div>
        </div>
        <p>{model.description}</p>
      </div>
      <table className="w-full">
        <thead className="border-b">
          {instance.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  colSpan={header.colSpan}
                  className="text-left"
                >
                  <p className="px-4 py-2 text-sm font-normal">
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </p>
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {instance.getRowModel().rows.map((row) => (
            <tr key={row.id} className="cursor-pointer hover:bg-neutral-50">
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="py-4">
                  <p className="px-4 text-sm text-black text-opacity-70">
                    {cell.getValue()}
                  </p>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
