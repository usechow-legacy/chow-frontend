import { Column, ColumnDef, Row, Table } from "@tanstack/react-table";
import { DotsHorizontalIcon, HeightIcon } from "@radix-ui/react-icons";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import dayjs from "dayjs";
import { FieldTypes } from "~/data/fields.data";
import { FieldType } from "~/interfaces/fields/field.type";
import { MediaType } from "~/interfaces/media.type";
import { ModelType } from "~/interfaces/models/model.type";
import { Badge } from "~/components/ui/badge";

export type GetColumns = (model: ModelType) => ColumnDef<unknown>[];

export const getColumns: GetColumns = (model) => {
  if (!model || !model.fields || !model.fields.length) return [];

  const columns = model.fields.map((field) => {
    return {
      accessorKey: field.physical_name,
      header: ({ column }: { column: Column<unknown>; table: Table<unknown> }) => {
        if (field.type === FieldTypes.TEXT || field.type === FieldTypes.EMAIL) {
          return (
            <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
              {field.logical_name}
              <HeightIcon className="w-4 h-4 ml-2" />
            </Button>
          );
        }

        return field.logical_name;
      },
      cell: ({ row }: { row: Row<unknown> }) => getCellValue(row, model, field),
    };
  });

  columns.push({
    accessorKey: "actions",
    header: () => <></>,
    cell: ({ row }) => {
      const content = row.original as { id: string };

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="w-8 h-8 p-0">
              <span className="sr-only">Open menu</span>
              <DotsHorizontalIcon className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => navigator.clipboard.writeText(content.id)}>
              Copy payment ID
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>View customer</DropdownMenuItem>
            <DropdownMenuItem>View payment details</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  });

  columns.unshift({
    accessorKey: "select",
    header: ({ table }: { table: Table<unknown> }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate")}
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
  });

  return columns;
};

const getCellValue = (row: Row<unknown>, model: ModelType, field: FieldType) => {
  const value = row.getValue(field.physical_name);

  switch (field?.type) {
    case FieldTypes.TEXT:
      return (
        <div>
          <p className="whitespace-nowrap overflow-ellipsis">{value as string}</p>
        </div>
      );

    case FieldTypes.FORMATTED_TEXT:
      return (
        <div className="col-span-2">
          Tipo di campo non supportato
          {/* <button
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
          </button> */}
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
      const media = value as Array<MediaType>;
      if (!media || !media.length) {
        return "Media non presente";
      }

      return (
        <div className="flex items-center w-24 h-10">
          <Badge variant="secondary">{`${media.length} media`}</Badge>
        </div>
      );
    }

    case FieldTypes.RELATION: {
      const relation = value as {
        display_field: string;
        values: Array<{ [key: string]: unknown }>;
      };
      if (!relation) {
        return "Relazione non presente";
      }

      return getRelationValue(relation.display_field, relation.values);
    }

    default: {
      return "Campo non supportato";
    }
  }
};

const getRelationValue = (label: string, values: Array<{ [key: string]: unknown }>) => {
  if (!values) {
    return "Relazione non presente";
  }

  if (values.length === 1) {
    return values[0][label];
  }

  return (
    <div className="flex items-center w-full">
      <div className="flex items-center justify-center w-full p-2 bg-opacity-25 rounded-md bg-gray-40">
        <span className="text-sm text-black">{values.length} elementi</span>
      </div>
    </div>
  );
};
