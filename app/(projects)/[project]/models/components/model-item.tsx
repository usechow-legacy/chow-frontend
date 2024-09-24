"use client";

import { Model } from "@/lib/entities/model.entity";
import { StackIcon } from "@radix-ui/react-icons";
import Link from "next/link";
import { useParams } from "next/navigation";
import { twMerge } from "tailwind-merge";

export default function ModelItem({ item }: { item: Model }) {
  const params = useParams<{ project: string; model: string }>();
  return (
    <Link href={`/${params.project}/models/${item.physicalName}/content`}>
      <div
        className={twMerge(
          "flex flex-row items-center space-x-3 text-sm px-[18px] py-2 rounded-lg transition-colors cursor-pointer w-full",
          params.model === item.physicalName.toString()
            ? "bg-secondary text-white"
            : "hover:bg-secondary hover:text-white",
        )}
      >
        <StackIcon />
        <span>{item.logicalName}</span>
      </div>
    </Link>
  );
}
