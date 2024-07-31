"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Field } from "@/lib/entities/field.entity";
import { ColumnDef } from "@tanstack/react-table";

export const getColumns: (fields: Array<Field>) => ColumnDef<unknown>[] = (fields) => {
  const columns = fields.map((field) => ({
    accessorKey: field.physicalName,
    header: field.logicalName,
  }));

  columns.push({
    accessorKey: "checkbox",
    header: ({ table }) => (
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
    enableSorting: false,
    enableHiding: false,
  });

  return columns;
};
