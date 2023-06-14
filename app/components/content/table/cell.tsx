import { useFetcher } from "@remix-run/react";
import type { ServiceResponse } from "~/interfaces/core.type";
import type { Cell } from "@tanstack/react-table";
import Actions from "~/constants/actions.constants";
import { HiXMark } from "react-icons/hi2";
import type { ModelType } from "~/interfaces/models/model.type";
import type { MediaType } from "~/interfaces/media.type";
import Spinner from "~/components/core/spinner";

type Props = {
  cell: Cell<any, unknown>;
  model: ModelType;
};

export default function CellComponent({ cell, model }: Props) {
  const fetcher = useFetcher<ServiceResponse<{ [key: string]: string }>>();

  if (cell.column.id === "checkbox") {
    return (
      <input
        type="checkbox"
        name="checkbox"
        id="checkbox"
        onClick={(event) => {
          event.stopPropagation();
        }}
      />
    );
  }

  if (cell.column.id === "actions") {
    return (
      <div className="flex justify-end">
        <fetcher.Form method="POST" className="flex">
          <input type="hidden" name="id" value={cell.row.original.id} />
          <button
            className="p-2"
            name="action"
            value={Actions.DELETE_CONTENT}
            onClick={(event) => {
              event.stopPropagation();
            }}
          >
            {fetcher.state === "loading" || fetcher.state === "submitting" ? (
              <Spinner variant="secondary" />
            ) : (
              <HiXMark className="stroke-1" />
            )}
          </button>
        </fetcher.Form>
      </div>
    );
  }

  return (
    <p className="text-sm text-black text-opacity-70">
      {_getCellValue(cell, model) as any}
    </p>
  );
}

const _getCellValue = (cell: Cell<any, unknown>, model: ModelType) => {
  const field = model.fields?.find(
    (field) => field.physical_name === cell.column.id
  );
  const value = cell.getValue();

  switch (field?.type) {
    case 0:
    case 1:
    case 2:
    case 3:
    case 4:
    case 5: {
      return value;
    }
    case 6: {
      const [media] = value as Array<MediaType>;
      if (!media) {
        return "Media non presente";
      }

      return (
        <div className="h-10 w-24">
          <img
            className="w-full h-full object-contain rounded-md"
            src={media.url}
            alt={media.description}
          />
        </div>
      );
    }
    case 7: {
      const relation = value as { [key: string]: unknown };
      if (!relation) {
        return "Relazione non presente";
      }

      return relation[field.relation.physical_name];
    }

    default: {
      return "Campo non supportato";
    }
  }
};
