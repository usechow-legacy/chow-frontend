"use client";

import { Model } from "@/lib/entities/model.entity";
import Link from "next/link";
import { useParams } from "next/navigation";
import { twMerge } from "tailwind-merge";

export default function ModelItem({ item }: { item: Model }) {
  const params = useParams<{ project: string; model: string }>();
  return (
    <Link href={`/${params.project}/models/${item.physicalName}`}>
      <div
        className={twMerge(
          "text-sm px-4 py-2 rounded transition-colors cursor-pointer w-full mt-1",
          params.model === item.id.toString() ? "bg-zinc-100" : "hover:bg-zinc-100 hover:bg-opacity-50"
        )}
      >
        {item.logicalName}
      </div>
    </Link>
  );
}
