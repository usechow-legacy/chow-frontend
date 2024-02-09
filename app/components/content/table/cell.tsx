import type { NavigateFunction } from "@remix-run/react";
import { useFetcher, useNavigate, useSearchParams } from "@remix-run/react";
import type { ServiceResponse } from "~/interfaces/core.type";
import type { Cell } from "@tanstack/react-table";
import Actions from "~/constants/actions.constants";
import { HiXMark } from "react-icons/hi2";
import type { ModelType } from "~/interfaces/models/model.type";
import type { MediaType } from "~/interfaces/media.type";
import Spinner from "~/components/core/spinner";
import dayjs from "dayjs";
import { FieldTypes } from "~/data/fields.data";

type Props = {
  cell: Cell<any, unknown>;
  model: ModelType;
};

export default function CellComponent({ cell, model }: Props) {
  const fetcher = useFetcher<ServiceResponse<{ [key: string]: string }>>();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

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
    <div className="text-sm text-black text-opacity-70">
      {_getCellValue(cell, model, navigate, searchParams) as any}
    </div>
  );
}

const _getCellValue = (
  cell: Cell<any, unknown>,
  model: ModelType,
  navigate: NavigateFunction,
  searchParams: URLSearchParams
) => {
  const field = model.fields?.find(
    (field) => field.physical_name === cell.column.id
  );
  const value = cell.getValue();

  switch (field?.type) {
    case FieldTypes.TEXT:
      return (
        <div>
          <p className="whitespace-nowrap overflow-ellipsis">
            {value as string}
          </p>
        </div>
      );

    case FieldTypes.FORMATTED_TEXT:
      return (
        <div className="col-span-2">
          <button
            type="button"
            className="px-8 py-2 text-xs font-medium text-black uppercase rounded-lg outline-none bg-gray-94 text-opacity-70 hover:bg-gray-84"
            onClick={(event) => {
              event.stopPropagation();
              searchParams.append("action", Actions.EDIT_CONTENT);
              searchParams.append("id", cell.row.original.id);
              searchParams.append(Actions.OPEN_RICH_TEXT_EDITOR, "true");
              navigate(`?${searchParams.toString()}`);
            }}
          >
            Apri editor
          </button>
        </div>
      );

    case FieldTypes.EMAIL: {
      return <p>{value as string}</p>;
    }

    case FieldTypes.HIDDEN_TEXT:
      return "Testo nascosto";

    case FieldTypes.NUMBER: {
      return <p>{value as number}</p>;
    }

    case FieldTypes.DECIMAL_NUMBER: {
      return <p>Number.parseFloat(value as string).toFixed(2)</p>;
    }

    case FieldTypes.DATE: {
      return <p>{dayjs(value as string).format("DD/MM/YYYY")}</p>;
    }

    case FieldTypes.MEDIA: {
      const [media] = value as Array<MediaType>;
      if (!media) {
        return "Media non presente";
      }

      return (
        <div className="w-24 h-10">
          <img
            className="object-contain w-full h-full rounded-md"
            src={media.url}
            alt={media.description}
          />
        </div>
      );
    }

    case FieldTypes.RELATION: {
      const relation = value as {
        label: string;
        values: Array<{ [key: string]: unknown }>;
      };
      if (!relation) {
        return "Relazione non presente";
      }

      return _getRelationValue(relation.label, relation.values);
    }

    default: {
      return "Campo non supportato";
    }
  }
};

const _getRelationValue = (
  label: string,
  values: Array<{ [key: string]: unknown }>
) => {
  if (!values) {
    return "Relazione non presente";
  }

  if (values.length === 1) {
    return values[0][label];
  }

  return (
    <div className="flex items-center w-full">
      <div className="p-2 bg-gray-40 bg-opacity-25 rounded-md w-full flex items-center justify-center">
        <span className="text-black text-sm">{values.length} elementi</span>
      </div>
    </div>
  );
};
