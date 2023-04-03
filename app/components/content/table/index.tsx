import { useNavigate } from "@remix-run/react";
import type { ColumnDef } from "@tanstack/react-table";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import Actions from "~/constants/actions.constants";

type Props = {
  columns: ColumnDef<any>[];
  data: Array<any>;
};

export default function Table({ columns, data }: Props) {
  const navigate = useNavigate();

  const table = useReactTable({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <table className="w-full">
      <thead className="bg-gray-94">
        {table.getHeaderGroups().map((headerGroup) => (
          <tr key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <th
                key={header.id}
                colSpan={header.colSpan}
                className="text-left"
              >
                <p className="px-4 py-4 text-sm font-medium">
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
        {table.getRowModel().rows.map((row) => (
          <tr
            key={row.id}
            className="cursor-pointer hover:bg-gray-94 hover:bg-opacity-50"
            onClick={() =>
              navigate(`?action=${Actions.EDIT_CONTENT}&id=${row.original.id}`)
            }
          >
            {row.getVisibleCells().map((cell) => (
              <td key={cell.id} className="px-4 py-6">
                <p className="text-sm text-black text-opacity-70">
                  {cell.column.id === "checked" ? (
                    <input type="checkbox" name="checked" id="checked" />
                  ) : (
                    (cell.getValue() as any)
                  )}
                </p>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
