"use client";

import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect } from "react";

export default function Pagination() {
  const searchParams = useSearchParams();

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set(name, value);

      return params.toString();
    },
    [searchParams]
  );

  const handleQueryPush = (name: string, value: string) => {
    console.log(`Pushing query: ${name}=${value}`);
  };

  useEffect(() => {
    console.log(searchParams);
  }, [searchParams]);

  return (
    <div className="flex flex-row items-center justify-end px-4 pt-4 space-x-2">
      <div>
        <Select onValueChange={(value) => handleQueryPush("limit", value)}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Theme" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="10">10 per page</SelectItem>
            <SelectItem value="20">20 per page</SelectItem>
            <SelectItem value="50">50 per page</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-row items-center space-x-3 border divide-x rounded-md">
        <div className="py-1 pl-3">
          <p className="text-xs text-gray-500">
            <span className="font-medium text-gray-700">1-20</span> of 1000
          </p>
        </div>

        <div className="flex flex-row items-center px-1 py-1">
          <Button
            variant="ghost"
            size="icon"
            className="border-none"
            onClick={() => handleQueryPush("page", "page - 1")}
          >
            <ChevronLeft className="size-3" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="border-none"
            onClick={() => handleQueryPush("page", "page - 1")}
          >
            <ChevronRight className="size-3" />
          </Button>
        </div>
      </div>
    </div>
  );
}
