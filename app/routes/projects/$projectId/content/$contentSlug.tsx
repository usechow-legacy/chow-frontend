import type { LoaderFunction } from "@remix-run/node";
import { useLoaderData, useNavigate } from "@remix-run/react";
import {
  createTable,
  getCoreRowModel,
  useTableInstance,
} from "@tanstack/react-table";
import { AddSquare, Filter, Setting } from "iconsax-react";
import { generateApiLink } from "~/constants";
import type { ModelType } from "~/interfaces/models/model";
import type { FieldType } from "~/interfaces/models/modelField";
import { requireUserTokenAndPayload } from "~/utils/session.server";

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
  const { token } = await requireUserTokenAndPayload(request);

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
  console.log(content);

  return { content, model, params };
};

export default function ContentEditor() {
  const { content, model, params } = useLoaderData<LoaderDataType>();
  const navigate = useNavigate();

  const table = createTable();
  const columns = model.fields.map((field: FieldType) =>
    table.createDataColumn((row: any) => row[field.physical_name], {
      id: field.physical_name,
      cell: (info) => info.getValue(),
      header: () => <>{field.logical_name}</>,
    })
  );

  const instance = useTableInstance(table, {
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
                    {header.isPlaceholder ? null : header.renderHeader()}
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
                    {cell.renderCell()}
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
