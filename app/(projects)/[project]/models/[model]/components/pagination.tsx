"use client";

import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CaretDownIcon } from "@radix-ui/react-icons";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect } from "react";

export default function Pagination({ total }: { total: number }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const currentPage = parseInt(searchParams.get("page") || "0");
  const currentLimit = parseInt(searchParams.get("limit") || "20");

  const updateQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set(name, value);

      return params.toString();
    },
    [searchParams]
  );

  const handleQueryPush = (name: string, value: string) => {
    router.push(`?${updateQueryString(name, value)}`);
  };

  return (
    <div className="flex flex-row items-center justify-end px-4 pt-4 space-x-2">
      <Select onValueChange={(value) => handleQueryPush("limit", value)} defaultValue={String(currentLimit)}>
        <SelectTrigger className="w-[128px] h-8 border-gray-200 shadow-none">
          <div className="flex flex-row items-center justify-between w-full">
            <p className="text-xs text-gray-500">
              <span className="font-medium text-gray-700">{currentLimit}</span> per page
            </p>
            <CaretDownIcon />
          </div>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="10" className="text-xs text-gray-500 group">
            <span className="font-medium text-gray-700 group-hover:text-primary-600">10</span> per page
          </SelectItem>
          <SelectItem value="20" className="text-xs text-gray-500 group">
            <span className="font-medium text-gray-700 group-hover:text-primary-600">20</span> per page
          </SelectItem>
          <SelectItem value="50" className="text-xs text-gray-500 group">
            <span className="font-medium text-gray-700 group-hover:text-primary-600">50</span> per page
          </SelectItem>
        </SelectContent>
      </Select>

      <div className="flex flex-row items-center space-x-3 border divide-x rounded-md">
        <div className="py-1 pl-3">
          <p className="text-xs text-gray-500">
            <span className="font-medium text-gray-700">
              {currentPage * currentLimit + 1}-{currentPage * currentLimit + currentLimit}
            </span>{" "}
            of {total}
          </p>
        </div>

        <div className="flex flex-row items-center px-1 py-1">
          <Button
            variant="ghost"
            size="icon"
            className="border-none"
            disabled={currentPage === 0}
            onClick={() => handleQueryPush("page", String(currentPage - 1))}
          >
            <ChevronLeft className="size-3" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="border-none"
            onClick={() => handleQueryPush("page", String(currentPage + 1))}
          >
            <ChevronRight className="size-3" />
          </Button>
        </div>
      </div>
    </div>
  );
}
