"use client";
import { Model } from "@/lib/entities/model.entity";
import { DataTableViewOptions } from "./data-table-view-options";
import { Button } from "@/components/ui/button";
import { CardStackIcon, MixerHorizontalIcon } from "@radix-ui/react-icons";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { DataTable } from "./data-table";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { getColumns } from "./columns";
import { getCoreRowModel, useReactTable, VisibilityState } from "@tanstack/react-table";
import { useEffect, useState } from "react";
import { Media } from "@/lib/entities/media.entity";
import ModelSheet from "./model-sheet";
import Content from "./content";
import { useLocalStorage } from "@/lib/hooks/useLocalStorage";

export function ContentPage({
  projectPhysicalName,
  model,
  content,
  models,
  media,
}: {
  projectPhysicalName: string;
  model: Model;
  content: Record<string, unknown>[];
  models: Model[];
  media: Media[];
}) {
  const { getItem, setItem } = useLocalStorage(`${projectPhysicalName}-${model.physicalName}-columnshiding`);

  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>(getItem() || {});

  useEffect(() => {
    setItem(columnVisibility);
  }, [columnVisibility]);

  const columns = getColumns(model.fields || []) as any;

  const table = useReactTable({
    data: content,
    columns,
    getCoreRowModel: getCoreRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    state: {
      columnVisibility,
    },
  });

  return (
    <div className="flex flex-col w-full h-full py-4">
      <div className="flex flex-row items-center justify-between h-8 px-4 mb-4">
        <div className="flex flex-row items-baseline space-x-1.5">
          <h2 className="font-medium cursor-pointer select-none">{model.logicalName}</h2>
          <p className="text-xs text-gray-600">#{model.physicalName}</p>
        </div>

        <div className="flex flex-row h-full">
          <div className="flex flex-row space-x-2 text-gray-700">
            <DataTableViewOptions table={table} />

            <Button size="sm" variant="ghost" className="flex flex-row space-x-1.5 font-normal">
              <MixerHorizontalIcon className="size-3.5" /> <span>Filters</span>
            </Button>

            <Button size="sm" variant="ghost" className="flex flex-row space-x-1.5 font-normal">
              <CardStackIcon className="size-3.5" /> <span>Import/Export</span>
            </Button>
          </div>

          <div className="py-1.5 pl-3 pr-6">
            <Separator orientation="vertical" />
          </div>

          <div className="flex flex-row space-x-2">
            <ModelSheet models={models} model={model} />

            <Content model={model} project={projectPhysicalName} media={media} />
          </div>
        </div>
      </div>

      <ScrollArea className="flex flex-col flex-1 w-full overflow-hidden border-y border-y-gray-200">
        {!!model.fields && model.fields.length > 0 ? <DataTable table={table} /> : "No models found"}
      </ScrollArea>

      <Pagination>
        <PaginationContent className="flex justify-end w-full px-4 pt-4 text-gray-500">
          <PaginationItem>
            <PaginationPrevious href="#" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">1</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
