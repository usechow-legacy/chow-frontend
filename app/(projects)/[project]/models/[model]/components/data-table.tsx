"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { flexRender, getCoreRowModel, useReactTable, VisibilityState } from "@tanstack/react-table";
import { getColumns } from "./columns";
import ContentSheet from "./content-sheet";
import { Model } from "@/lib/entities/model.entity";
import React, { useEffect } from "react";
import { useModelContext } from "@/contexts/model.context";
import { useLocalStorage } from "@/lib/hooks/use-local-storage";
import { getColumnVisibilyStorageKey } from "@/lib/constants";

export function DataTable<TData, TValue>({ model, data }: { model: Model; data: Array<Record<string, unknown>> }) {
  const context = useModelContext();
  const columns = getColumns(model.fields!) as any;
  const localstorage = useLocalStorage();

  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    state: {
      columnVisibility,
    },
  });

  useEffect(() => {
    if (!context.content?.table) {
      context.content?.setTable(table);
    }
  }, [context, table]);

  useEffect(() => {
    if (localstorage && columnVisibility) {
      setColumnVisibility(
        localstorage.getItem(getColumnVisibilyStorageKey(context.project!, context.model?.physicalName!)) || {}
      );
    }
  }, [columnVisibility, context.model?.physicalName, context.project, localstorage]);

  return (
    <div>
      <Table>
        <TableHeader className="bg-gray-50">
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                return (
                  <TableHead key={header.id} className="text-xs">
                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                );
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody className="text-sm text-gray-700">
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => (
              <ContentSheet key={row.id} model={model} content={row.original}>
                <TableRow key={row.id} data-state={row.getIsSelected() && "selected"} className="cursor-pointer">
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
                  ))}
                </TableRow>
              </ContentSheet>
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
  );
}
