"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useModelContext } from "@/contexts/model.context";
import { getColumnVisibilyStorageKey } from "@/lib/constants";
import { useLocalStorage } from "@/lib/hooks/use-local-storage";
import { LayoutIcon } from "@radix-ui/react-icons";
import { useEffect } from "react";

export default function ColumnsHiding() {
  const context = useModelContext();
  const localStorage = useLocalStorage();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button size="sm" variant="ghost" className="flex flex-row space-x-1.5 font-normal">
          <LayoutIcon className="size-3.5" /> <span>Columns</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {context.content?.table &&
          context.content?.table
            .getAllColumns()
            .filter((column) => column.getCanHide())
            .map((column) => {
              return (
                <DropdownMenuCheckboxItem
                  key={column.id}
                  className="capitalize"
                  checked={column.getIsVisible()}
                  onCheckedChange={() => {
                    const key = getColumnVisibilyStorageKey(context.project!, context.model?.physicalName!);
                    const state = localStorage.getItem(key) || {};

                    localStorage.setItem(key, { ...state, [column.id]: !column.getIsVisible() });
                    column.toggleVisibility(!column.getIsVisible());
                  }}
                >
                  {column.columnDef.header?.toString()}
                </DropdownMenuCheckboxItem>
              );
            })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
