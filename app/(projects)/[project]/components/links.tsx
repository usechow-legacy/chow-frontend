"use client";

import { Button } from "@/components/ui/button";
import { FileTextIcon, ImageIcon, StackIcon } from "@radix-ui/react-icons";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import SettingsDropdown from "./settings-dropdown";
import { Project } from "@/lib/entities/project.entity";

export default function Links({ projects, current }: { projects: Array<Project>; current: string }) {
  const pathname = usePathname();

  return (
    <div className="flex flex-col justify-between h-full px-4 py-4 border-r border-200">
      <div className="flex flex-col items-center justify-center">
        <Link href="/" passHref legacyBehavior>
          <Image src="/logo.jpg" alt="Project Cover" width={32} height={32} className="cursor-pointer" />
        </Link>

        <div className="flex flex-col py-8 space-y-6">
          <Link href={`/${current}/models`} passHref legacyBehavior>
            <Button
              variant="ghost"
              size="icon"
              className={`size-8 ${pathname.includes(`/${current}/models`) && "bg-gray-50"}`}
            >
              <StackIcon className="size-4" />
            </Button>
          </Link>

          <Link href={`/${current}/pages`} passHref legacyBehavior>
            <Button
              variant="ghost"
              size="icon"
              className={`size-8 ${pathname === `/${current}/pages` && "bg-gray-50"}`}
            >
              <FileTextIcon className="size-4" />
            </Button>
          </Link>

          <Link href={`/${current}/media`} passHref legacyBehavior>
            <Button
              variant="ghost"
              size="icon"
              className={`size-8 ${pathname === `/${current}/media` && "bg-gray-50"}`}
            >
              <ImageIcon className="size-4" />
            </Button>
          </Link>
        </div>
      </div>

      <div>
        <Link href={`/${current}/settings`} passHref legacyBehavior>
          <SettingsDropdown pathname={pathname} projects={projects} current={current} />
        </Link>
      </div>
    </div>
  );
}
