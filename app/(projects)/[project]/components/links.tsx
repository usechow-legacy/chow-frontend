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
    <div className="flex flex-col justify-between h-full px-4 py-4 border-r border-200">
      <div className="flex flex-col items-center justify-center">
        <Link href="/" passHref legacyBehavior>
          <Image src="/logo.jpg" alt="Project Cover" width={32} height={32} className="cursor-pointer" />
        </Link>

        <div className="flex flex-col py-8 space-y-6">
          <Link href={`/${project}/models`} passHref legacyBehavior>
            <Button
              variant="ghost"
              size="icon"
              className={`size-8 ${pathname.includes(`/${project}/models`) && "bg-gray-50"}`}
            >
              <StackIcon className="size-4" />
            </Button>
          </Link>

          <Link href={`/${project}/pages`} passHref legacyBehavior>
            <Button
              variant="ghost"
              size="icon"
              className={`size-8 ${pathname === `/${project}/pages` && "bg-gray-50"}`}
            >
              <FileTextIcon className="size-4" />
            </Button>
          </Link>

          <Link href={`/${project}/media`} passHref legacyBehavior>
            <Button
              variant="ghost"
              size="icon"
              className={`size-8 ${pathname === `/${project}/media` && "bg-gray-50"}`}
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
            className={`size-8 ${pathname === `/${project}/settings` && "bg-gray-50"}`}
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
