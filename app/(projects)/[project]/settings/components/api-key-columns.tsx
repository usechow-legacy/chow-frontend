"use client";
import { ColumnDef } from "@tanstack/react-table";
import { ApiKey } from "@/lib/entities/api-key.entity";
import { Button } from "@/components/ui/button";
import { DotsHorizontalIcon, HeightIcon } from "@radix-ui/react-icons";
import { Checkbox } from "@radix-ui/react-checkbox";
import ApiKeyDialog from "./api-key-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";
import { deleteApiKey } from "@/actions/settings.actions";

export const columns: ColumnDef<ApiKey>[] = [
  {
    id: "select",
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
  },
  {
    accessorKey: "name",
    header: ({ column }) => {
      return (
        <Button variant="ghost" className="p-0" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Name
          <HeightIcon className="w-4 h-4 ml-2" />
        </Button>
      );
    },
  },
  {
    accessorKey: "description",
    header: "Description",
  },
  {
    accessorKey: "key",
    header: "Key",
    cell: ({ row }) => row.original.key.slice(0, 2) + "**********",
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const apiKey = row.original;
      const [open, setOpen] = useState(false);

      /*useEffect(() => {
        if (fetcher && fetcher.data) {
          const response = fetcher.data as ServiceResponse<undefined>;

          if (response.success) {
            toast({
              title: "API Key deleted",
              description: "The API key has been successfully deleted.",
            });
          } else {
            toast({
              title: "Unexpected error",
              description: "An unexpected error occurred while deleting the API key, please try again later.",
              variant: "destructive",
            });
          }
        }
      }, [fetcher]);*/

      return (
        <>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="w-8 h-8 p-0">
                <span className="sr-only">Open menu</span>
                <DotsHorizontalIcon className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => navigator.clipboard.writeText(apiKey.key)}>
                Copy API key
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  setOpen(true);
                }}
              >
                Edit
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-destructive"
                onClick={async () => {
                  await deleteApiKey("", apiKey.key);
                }}
              >
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <ApiKeyDialog action="edit" dialogState={{ open, setOpen }} apiKey={apiKey} />
        </>
      );
    },
  },
];
