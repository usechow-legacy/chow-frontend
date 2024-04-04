import { PlusIcon } from "@radix-ui/react-icons";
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
];

export default function TeamSettings() {
  const loader = useLoaderData<Loader>();

  const table = useReactTable({
    data: loader.admins as unknown as Array<Admin>,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="p-4 space-y-8">
      <div className="flex flex-row items-center justify-between">
        <div>
          <Heading>Team Settings</Heading>
          <Muted>Here you can manage your team members and their roles.</Muted>
        </div>

        <Button variant="outline" className="text-foreground gap-1.5">
          <PlusIcon />
          Add team mebmber
        </Button>
      </div>

      <Separator />

      <div className="grid grid-cols-9 gap-x-4">
        <div className="col-span-3">
          <Paragraph>Active members</Paragraph>
          <Muted>Add or remove team members, and manage their roles and permissions.</Muted>
        </div>

        <div className="col-span-6">
          <div className="border rounded-md">
            <Table>
              <TableHeader>
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header) => {
                      return (
                        <TableHead key={header.id}>
                          {header.isPlaceholder
                            ? null
                            : flexRender(header.column.columnDef.header, header.getContext())}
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
      </div>
    </div>
  );
}
