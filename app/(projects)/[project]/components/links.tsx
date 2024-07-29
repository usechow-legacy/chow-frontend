"use client";

import { Button } from "@/components/ui/button";
import { FileTextIcon, ImageIcon, StackIcon } from "@radix-ui/react-icons";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function Links({ project }: { project: string }) {
  const pathname = usePathname();

  return (
    <div className="h-full flex flex-col justify-between border-r border-200 px-4 py-4">
      <div className="flex items-center justify-center flex-col">
        <Link href="/" passHref legacyBehavior>
          <Image src="/logo.jpg" alt="Project Cover" width={32} height={32} className="cursor-pointer" />
        </Link>

        <div className="space-y-6 flex flex-col py-8">
          <Link href={`/${project}/models`} passHref legacyBehavior>
            <Button
              variant="ghost"
              size="icon"
              className={`size-8 ${pathname.includes(`/${project}/models`) && "bg-gray-100"}`}
            >
              <StackIcon className="size-4" />
            </Button>
          </Link>

          <Link href={`/${project}/pages`} passHref legacyBehavior>
            <Button
              variant="ghost"
              size="icon"
              className={`size-8 ${pathname === `/${project}/pages` && "bg-gray-100"}`}
            >
              <FileTextIcon className="size-4" />
            </Button>
          </Link>

          <Link href={`/${project}/media`} passHref legacyBehavior>
            <Button
              variant="ghost"
              size="icon"
              className={`size-8 ${pathname === `/${project}/media` && "bg-gray-100"}`}
            >
              <ImageIcon className="size-4" />
            </Button>
          </Link>
        </div>
      </div>

      <div>
        <Link href={`/${project}/settings`} passHref legacyBehavior>
          <Button
            variant="ghost"
            size="icon"
            className={`size-8 ${pathname === `/${project}/settings` && "bg-gray-100"}`}
          >
            <Avatar>
              <AvatarImage src="" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
          </Button>
        </Link>
      </div>
    </div>
  );
}
