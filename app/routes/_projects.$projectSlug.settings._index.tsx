import { DotsHorizontalIcon, HeightIcon, Pencil1Icon } from "@radix-ui/react-icons";
import { ActionFunction, LoaderFunction, json } from "@remix-run/node";
import { useFetcher, useLoaderData } from "@remix-run/react";
import { Heading, Muted } from "~/components/typography";
import { Button } from "~/components/ui/button";
import { Separator } from "~/components/ui/separator";
import { ProjectType } from "~/interfaces/projects.type";
import { getProjectByPhysicalName } from "~/services/projects.service";
import { getAccessTokenAndPayload } from "~/utils/session.server";

import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "~/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import { useEffect, useState } from "react";
import { Checkbox } from "~/components/ui/checkbox";
import { createApiKey, deleteApiKey, getApiKeys, updateApiKey } from "~/services/settings.service";
import Actions from "~/constants/actions.constants";
import { ServiceResponse } from "~/interfaces/core.type";
import { useToast } from "~/components/ui/use-toast";
import ApiKeyDialog from "~/components/settings/project/api-key/api-key.dialog";
import { ApiKey } from "~/lib/entities/api-key.entity";

type Loader = {
  project: ProjectType;
  keys: Array<ApiKey>;
};

export const loader: LoaderFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const project = await getProjectByPhysicalName(accessToken, params.projectSlug!);
  const keys = await getApiKeys({ token: accessToken, project: project.physicalName });

  return json<Loader>({
    project,
    keys: keys.data,
  });
};

export const action: ActionFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const body = await request.json();

  switch (body.action) {
    case Actions.ADD_API_KEY: {
      return createApiKey({
        token: accessToken,
        project: params.projectSlug!,
        name: body.name,
        description: body.description,
      });
    }

    case Actions.EDIT_API_KEY: {
      return updateApiKey({
        token: accessToken,
        project: params.projectSlug!,
        apiKeyId: body.id,
        name: body.name,
        description: body.description,
      });
    }

    case Actions.DELETE_API_KEY: {
      return deleteApiKey({
        token: accessToken,
        project: params.projectSlug!,
        key: body.id,
      });
    }

    default:
      throw new Error("Invalid action");
  }
};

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
          Email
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
    header: "key",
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

export default function ProjectSettings() {
  const { project, keys } = useLoaderData<Loader>();
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [rowSelection, setRowSelection] = useState({});

  const table = useReactTable({
    initialState: {
      pagination: {
        pageSize: 5,
      },
    },
    data: keys as unknown as Array<ApiKey>,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      rowSelection,
    },
  });

  return (
    <div className="w-full">
      <div className="flex flex-row items-center justify-between px-4 py-4">
        <div className="flex flex-row items-center space-x-4">
          <img className="object-contain w-32 aspect-video" src={project.logo.path} alt={project.logo.name} />

          <div className="flex flex-col">
            <Heading>{project.logicalName}</Heading>
            <Muted>#{project.physicalName}</Muted>
          </div>
        </div>

        <Button variant="outline" className="flex space-x-2 flec-row">
          <Pencil1Icon className="w-3 h-3" />
          <span>Edit Project</span>
        </Button>
      </div>

      <Separator />

      <div className="m-4">
        <div className="flex items-end justify-between mb-4">
          <Heading>API Keys</Heading>

          <ApiKeyDialog action={Actions.ADD_API_KEY} />
        </div>

        <div className="border rounded-md">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => {
                    return (
                      <TableHead key={header.id} className="text-foreground">
                        {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                      </TableHead>
                    );
                  })}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow key={row.id} data-state={row.getIsSelected() && "selected"}>
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id} className="text-muted-foreground">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length} className="h-24 text-center">
                    No results.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <div className="flex flex-row items-center justify-between pt-4">
          <div className="flex-1 text-sm text-muted-foreground">
            {table.getFilteredSelectedRowModel().rows.length} of {table.getFilteredRowModel().rows.length} row(s)
            selected.
          </div>

          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              Previous
            </Button>
            <Button variant="outline" size="sm" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
