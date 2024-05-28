import { DotsHorizontalIcon, HeightIcon } from "@radix-ui/react-icons";
import { ColumnDef } from "@tanstack/react-table";
import { Button } from "~/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import Actions from "~/constants/actions.constants";
import { ApiKey } from "~/lib/entities/api-key.entity";
import ApiKeyDialog from "./api-key.dialog";
import { ServiceResponse } from "~/interfaces/core.type";
import { useFetcher } from "@remix-run/react";
import { useToast } from "~/components/ui/use-toast";
import { useEffect, useState } from "react";
import { Checkbox } from "~/components/ui/checkbox";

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
      const fetcher = useFetcher();
      const { toast } = useToast();
      const [open, setOpen] = useState(false);

      useEffect(() => {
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
      }, [fetcher]);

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
                onClick={() => {
                  fetcher.submit(
                    {
                      id: apiKey.id,
                      action: Actions.DELETE_API_KEY,
                    },
                    {
                      method: "POST",
                      encType: "application/json",
                    },
                  );
                }}
              >
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <ApiKeyDialog action={Actions.EDIT_API_KEY} dialogState={{ open, setOpen }} apiKey={apiKey} />
        </>
      );
    },
  },
];
