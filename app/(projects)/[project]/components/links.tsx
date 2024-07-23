"use client";

import { Button } from "@/components/ui/button";
import {
  GearIcon,
  GridIcon,
  ImageIcon,
  StackIcon,
} from "@radix-ui/react-icons";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Links({ project }: { project: string }) {
  const pathname = usePathname();

  return (
    <div className="h-full flex flex-col justify-between border-r border-muted px-4 py-6">
      <div className="space-y-6 flex flex-col">
        <Link href={`/${project}`} passHref legacyBehavior>
          <Button
            variant="ghost"
            size="icon"
            className={`${pathname === `/${project}` ? "bg-muted" : ""}`}
          >
            <GridIcon className="w-5 h-5" />
          </Button>
        </Link>

        <Link href={`/${project}/pages`} passHref legacyBehavior>
          <Button
            variant="ghost"
            size="icon"
            className={`${pathname === `/${project}/pages` ? "bg-muted" : ""}`}
          >
            <StackIcon className="w-[22px] h-[22px]" />
          </Button>
        </Link>

        <Link href={`/${project}/media`} passHref legacyBehavior>
          <Button
            variant="ghost"
            size="icon"
            className={`${pathname === `/${project}/media` ? "bg-muted" : ""}`}
          >
            <ImageIcon className="w-5 h-5" />
          </Button>
        </Link>
      </div>

      <div>
        <Link href={`/${project}/settings`} passHref legacyBehavior>
          <Button
            variant="ghost"
            size="icon"
            className={`${
              pathname === `/${project}/settings` ? "bg-muted" : ""
            }`}
          >
            <GearIcon className="w-5 h-5" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
