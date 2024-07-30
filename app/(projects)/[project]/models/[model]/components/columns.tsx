"use client";

import { ColumnDef } from "@tanstack/react-table";

export type Payment = {
  id: string;
  title: string;
  description: string;
  content: string;
  authors: Array<string>;
  image: string;
};

export const columns: ColumnDef<Payment>[] = [
  {
    accessorKey: "title",
    header: "Title",
  },
  {
    accessorKey: "description",
    header: "Description",
  },
  {
    accessorKey: "authors",
    header: "Authors",
  },
  {
    accessorKey: "content",
    header: "Content",
  },
  {
    accessorKey: "image",
    header: "Image",
  },
];
