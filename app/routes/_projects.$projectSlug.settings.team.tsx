import { DotsHorizontalIcon, PlusIcon } from "@radix-ui/react-icons";
import { LoaderFunction, json } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { ColumnDef, flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { Heading, Muted, Paragraph } from "~/components/typography";
import { Button } from "~/components/ui/button";
import { Separator } from "~/components/ui/separator";
import { Admin } from "~/interfaces/common/admin";
import { getAdmins } from "~/services/projects.service";
import { getAccessTokenAndPayload } from "~/utils/session.server";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "~/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "~/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";

type Loader = {
  success: boolean;
  admins: Array<Admin>;
};

export const loader: LoaderFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const response = await getAdmins({ token: accessToken, project: params.projectSlug! });
  if (!response.success) {
    return json<Loader>({ success: false, admins: [] });
  }

  return json<Loader>({ success: true, admins: response.data });
};

export const columns: ColumnDef<Admin>[] = [
  {
    header: "Avatar",
    cell: ({ row }) => {
      const admin = row.original;
      return (
        <Avatar>
          <AvatarImage src="" />
          <AvatarFallback>{admin.firstname.charAt(0) + admin.lastname.charAt(0)}</AvatarFallback>
        </Avatar>
      );
    },
  },
  {
    accessorKey: "firstname",
    header: "First name",
  },
  {
    accessorKey: "lastname",
    header: "Last name",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "role",
    header: "Role",
    cell: () => {
      return <Paragraph>Admin</Paragraph>;
    },
  },
  {
    accessorKey: "actions",
    header: () => <></>,
    cell: () => {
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
            <DropdownMenuItem>Change role</DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">Remove</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];

export default function TeamSettings() {
  const loader = useLoaderData<Loader>();

  const table = useReactTable({
    data: loader.admins as unknown as Array<Admin>,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="w-full p-4 space-y-4">
      <div className="flex flex-row items-center justify-between">
        <div>
          <Heading>Team Settings</Heading>
          <Muted>Here you can manage your team members and their roles.</Muted>
        </div>

        <Button size="sm" className="gap-1.5">
          <PlusIcon />
          Add team mebmber
        </Button>
      </div>

      <Separator />

      <div className="border rounded-md">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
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
                    <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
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
    </div>
  );
}
