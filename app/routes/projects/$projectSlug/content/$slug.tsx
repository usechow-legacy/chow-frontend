import type { LoaderFunction } from "@remix-run/node";
import {
  Outlet,
  useLoaderData,
  useNavigate,
  useSearchParams,
} from "@remix-run/react";
import AddContentSheet from "~/components/content/addContentSheet";
import { Button } from "~/components/ui";
import { buildApiLink } from "~/constants";
import type { ModelType } from "~/interfaces/models/model.type";
import { getAccessTokenAndPayload } from "~/utils/session.server";

type ParamsType = {
  projectSlug: string;
  slug: string;
};

type LoaderDataType = {
  url: string;
  content: { [key: string]: any }[];
  model: ModelType;
  params: ParamsType;
};

export const loader: LoaderFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);

  const modelResponse = await fetch(buildApiLink(`/models/${params.slug}`), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      project: params.projectSlug as string,
    },
  });
  const model = await modelResponse.json();

  const contentResponse = await fetch(buildApiLink(`/content`), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      project: params.projectSlug as string,
      model: model.id as string,
    },
  });
  const content = await contentResponse.json();

  return { url: new URL(request.url).pathname, model, content, params };
};

export default function ContentEditor() {
  const [searchParams] = useSearchParams();
  const { url, model, content, params } = useLoaderData<LoaderDataType>();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col w-full h-full">
      <div className="flex flex-row items-center justify-between px-8 py-6 border-b border-gray-94">
        <div className="flex flex-col space-y-3">
          <div className="flex flex-row items-baseline space-x-2">
            <h3 className="font-semibold leading-none text-black">
              {model.logical_name}
            </h3>
            <h4 className="text-sm leading-none text-gray-84">
              #{model.physical_name}
            </h4>
          </div>
          <p className="text-black text-opacity-70">{model.description}</p>
        </div>
        <div className="flex flex-row space-x-4">
          <Button
            variant="secondary"
            onClick={() =>
              navigate(`/projects/${params.projectSlug}/editor/${params.slug}`)
            }
          >
            Modifica
          </Button>
          <Button
            variant="primary"
            onClick={() => navigate(`?action=add_content&model_id=${model.id}`)}
          >
            Aggiungi una riga
          </Button>
        </div>
      </div>
      <div className="px-8 pt-4">
        <div className="flex flex-row">
          {model.fields
            ?.sort((fieldA, fieldB) => fieldA.id - fieldB.id)
            .map((field) => (
              <div key={field.id} className="w-full">
                <div className="w-full border-b border-gray-84 pb-2">
                  <span className="font-semibold px-2">
                    {field.logical_name}
                  </span>
                </div>

                <div>
                  {content.map((row) => (
                    <div key={row.id} className="px-2 py-4">
                      {row[field.physical_name]}
                    </div>
                  ))}
                </div>
              </div>
            ))}
        </div>
      </div>

      {searchParams.get("action") === "add_content" && (
        <AddContentSheet model={model} url={url} />
      )}
    </div>
  );

  // const columns = model.fields.map((field: FieldType) => ({
  //   accessorKey: field.physical_name,
  //   header: () => <>{field.logical_name}</>,
  // }));

  // const instance = useReactTable({
  //   columns,
  //   data: content,
  //   getCoreRowModel: getCoreRowModel(),
  // });

  // return (
  //   <div className="w-full h-full bg-white">
  //     <div className="w-full px-4 py-4 space-y-2 bg-white">
  //       <div className="flex flex-row items-center justify-between w-full">
  //         <h1 className="text-2xl font-medium">
  //           {model.logical_name}
  //           <span className="text-xl text-neutral-400">
  //             #{model.physical_name}
  //           </span>
  //         </h1>
  //         <div className="flex flex-row space-x-6">
  //           <Filter />
  //           <button
  //             onClick={() =>
  //               navigate(
  //                 `/projects/${params.projectId}/models/${params.contentSlug}`
  //               )
  //             }
  //           >
  //             <Setting />
  //           </button>
  //           <AddSquare />
  //         </div>
  //       </div>
  //       <p>{model.description}</p>
  //     </div>
  //     <table className="w-full">
  //       <thead className="border-b">
  //         {instance.getHeaderGroups().map((headerGroup) => (
  //           <tr key={headerGroup.id}>
  //             {headerGroup.headers.map((header) => (
  //               <th
  //                 key={header.id}
  //                 colSpan={header.colSpan}
  //                 className="text-left"
  //               >
  //                 <p className="px-4 py-2 text-sm font-normal">
  //                   {header.isPlaceholder
  //                     ? null
  //                     : flexRender(
  //                         header.column.columnDef.header,
  //                         header.getContext()
  //                       )}
  //                 </p>
  //               </th>
  //             ))}
  //           </tr>
  //         ))}
  //       </thead>
  //       <tbody>
  //         {instance.getRowModel().rows.map((row) => (
  //           <tr key={row.id} className="cursor-pointer hover:bg-neutral-50">
  //             {row.getVisibleCells().map((cell) => (
  //               <td key={cell.id} className="py-4">
  //                 <p className="px-4 text-sm text-black text-opacity-70">
  //                   {cell.getValue()}
  //                 </p>
  //               </td>
  //             ))}
  //           </tr>
  //         ))}
  //       </tbody>
  //     </table>
  //   </div>
  // );
}
