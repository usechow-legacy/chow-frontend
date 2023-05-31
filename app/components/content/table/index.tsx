import { useNavigate } from "@remix-run/react";
import type { ColumnDef } from "@tanstack/react-table";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import Actions from "~/constants/actions.constants";
import CellComponent from "./cell";
import type { ModelType } from "~/interfaces/models/model.type";
import { useEffect } from "react";

type Props = {
  columns: ColumnDef<any>[];
  data: Array<any>;
  model: ModelType;
};

export default function Table({ columns, data, model }: Props) {
  const navigate = useNavigate();

  useEffect(() => {
    console.log({ dataaaa: data });
  }, [data]);

  const table = useReactTable({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <table className="table-auto">
      <thead className="bg-gray-94">
        {table.getHeaderGroups().map((headerGroup) => (
          <tr key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <th
                key={header.id}
                colSpan={header.colSpan}
                className="text-left"
              >
                <p className="px-8 py-4 text-sm font-medium w-fit">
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
      <tbody className="">
        {table.getRowModel().rows.map((row) => (
          <tr
            key={row.id}
            className="cursor-pointer hover:bg-gray-94 hover:bg-opacity-50"
            onClick={() =>
              navigate(`?action=${Actions.EDIT_CONTENT}&id=${row.original.id}`)
            }
          >
            {row.getVisibleCells().map((cell) => (
              <td key={cell.id} className="px-8 py-4 w-fit">
                <CellComponent cell={cell} model={model} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
