import { useFetcher } from "@remix-run/react";
import type { ServiceResponse } from "~/interfaces/core.type";
import type { Cell } from "@tanstack/react-table";
import { IoClose } from "react-icons/io5";
import Actions from "~/constants/actions.constants";

type Props = {
  cell: Cell<any, unknown>;
};

export default function CellComponent({ cell }: Props) {
  const fetcher = useFetcher<ServiceResponse<{ [key: string]: string }>>();

  if (cell.column.id === "checked") {
    return <input type="checkbox" name="checked" id="checked" />;
  }

  if (cell.column.id === "actions") {
    return (
      <fetcher.Form method="post">
        <input type="hidden" name="id" value={cell.row.original.id} />
        <button
          type="submit"
          className="p-2"
          name="action"
          value={Actions.DELETE_CONTENT}
        >
          <IoClose />
        </button>
      </fetcher.Form>
    );
  }

  return (
    <p className="text-sm text-black text-opacity-70">
      {cell.getValue() as any}
    </p>
  );
}
