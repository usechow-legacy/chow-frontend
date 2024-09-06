"use client";

import { Model } from "@/lib/entities/model.entity";
import Link from "next/link";
import { useParams } from "next/navigation";
import { twMerge } from "tailwind-merge";

export default function ModelItem({ item }: { item: Model }) {
  const params = useParams<{ project: string; model: string }>();
  return (
    <Link href={`/${params.project}/models/${item.physicalName}/content`}>
      <div
        className={twMerge(
          "text-sm px-3 py-2 rounded-lg transition-colors cursor-pointer w-full",
          params.model === item.physicalName.toString() ? "bg-gray-50" : "hover:bg-gray-100 hover:bg-opacity-50"
        )}
      >
        {item.logicalName}
      </div>
    </Link>
  );
}
