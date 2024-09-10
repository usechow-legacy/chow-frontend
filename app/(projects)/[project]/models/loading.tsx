import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="flex flex-col h-full w-full justify-between">
      <div className="flex flex-row items-center justify-between p-4 border-b border-b-gray-200">
        <div className="flex flex-row space-x-1.5 items-baseline">
          <Skeleton className="w-16 h-4" />
          <Skeleton className="w-12 h-3" />
        </div>

        <div className="flex flex-row items-center">
          <div className="flex flex-row items-center space-x-2">
            <Skeleton className="w-[97px] h-4" />
            <Skeleton className="w-[78px] h-4" />
            <Skeleton className="w-[125px] h-4" />
          </div>

          <div className="py-1.5 pl-3 pr-6">
            <Separator orientation="vertical" />
          </div>

          <div className="flex flex-row items-center space-x-2">
            <Skeleton className="w-[130px] h-8" />
            <Skeleton className="w-[100px] h-8" />
          </div>
        </div>
      </div>

      <div className="flex flex-row space-x-2 w-full items-center justify-end p-4 border-t border-t-gray-200">
        <Skeleton className="w-32 h-8" />
        <Skeleton className="w-32 h-8" />
      </div>
    </div>
  );
}
