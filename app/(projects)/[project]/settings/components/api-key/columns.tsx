"use client";

import { ApiKey } from "@/lib/entities/api-key.entity";
import { ColumnDef } from "@tanstack/react-table";

export const columns: ColumnDef<ApiKey>[] = [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "description",
    header: "Description",
  },
  {
    accessorKey: "key",
    header: "key",
    cell: ({ row }) => row.original.key.slice(0, 2) + "**********",
  },
];
