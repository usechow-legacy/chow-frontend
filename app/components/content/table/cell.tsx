import { useFetcher } from "@remix-run/react";
import type { ServiceResponse } from "~/interfaces/core.type";
import type { Cell } from "@tanstack/react-table";
import Actions from "~/constants/actions.constants";
import { HiXMark } from "react-icons/hi2";

type Props = {
  cell: Cell<any, unknown>;
};

export default function CellComponent({ cell }: Props) {
  const fetcher = useFetcher<ServiceResponse<{ [key: string]: string }>>();

  if (cell.column.id === "checkbox") {
    return (
      <div className="w-fit">
        <input type="checkbox" name="checkbox" id="checkbox" />
      </div>
    );
  }

  if (cell.column.id === "actions") {
    return (
      <div className="flex justify-end">
        <fetcher.Form method="POST" className="flex">
          <input type="hidden" name="id" value={cell.row.original.id} />
          <button
            type="submit"
            className="p-2"
            name="action"
            value={Actions.DELETE_CONTENT}
          >
            <HiXMark className="stroke-1" />
          </button>
        </fetcher.Form>
      </div>
    );
  }

  return (
    <p className="text-sm text-black text-opacity-70">
      {cell.getValue() as any}
    </p>
  );
}
