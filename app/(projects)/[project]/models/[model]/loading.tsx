import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="flex flex-col w-full h-full py-4">
      <div className="flex flex-row items-center justify-between h-8 px-4 mb-4">
        <Skeleton className="w-32 h-4" />

        <div className="flex flex-row h-full">
          <Skeleton className="w-[318px] h-6" />

          <div className="py-1.5 pl-3 pr-6">
            <Separator orientation="vertical" />
          </div>

          <div className="flex flex-row space-x-2">
            <Skeleton className="w-32 h-6" />

            <Skeleton className="w-[100px] h-6" />
          </div>
        </div>
      </div>

      <div className="flex flex-col flex-1 w-full overflow-hidden border-y border-y-gray-200">
        <div className="px-4 py-2 border-b border-gray-200">
          <Skeleton className="w-full h-6" />
        </div>
      </div>

      <div className="flex justify-end w-full px-4 py-4">
        <Skeleton className="w-64 h-4" />
      </div>
    </div>
  );
}
