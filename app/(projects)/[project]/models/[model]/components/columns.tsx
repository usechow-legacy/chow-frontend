"use client";

import { Checkbox } from "@/components/ui/checkbox";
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
    accessorKey: "checkbox",
    header: () => <Checkbox />,
    cell: ({ row }) => {
      return <Checkbox />;
    },
  },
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
    header: () => <span>Authors</span>,
    cell: ({ row }) => {
      return (
        <div className="text-xs bg-gray-50 py-0.5 px-2 rounded-sm text-nowrap items-center flex flex-row justify-center w-min">
          2 Selected
        </div>
      );
    },
  },
  {
    accessorKey: "content",
    header: () => <span>Content</span>,
    cell: ({ row }) => {
      return (
        <div className="text-xs bg-gray-50 py-0.5 px-2 rounded-sm text-nowrap items-center flex flex-row justify-center w-min">
          text
        </div>
      );
    },
  },
  {
    accessorKey: "image",
    header: () => <span>Image</span>,
    cell: ({ row }) => {
      return <div className="w-12 h-6 bg-gray-200 rounded"></div>;
    },
  },
];
