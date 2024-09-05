"use client";

import { Button } from "@/components/ui/button";
import { Project } from "@/lib/entities/project.entity";
import { FileTextIcon, ImageIcon, StackIcon } from "@radix-ui/react-icons";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import SettingsDropdown from "./settings-dropdown";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Admin } from "@/lib/entities/admin.entity";

export default function Links({
  admin,
  projects,
  current,
}: {
  admin: Admin;
  projects: Array<Project>;
  current: string;
}) {
  const pathname = usePathname();

  return (
    <div className="flex flex-col justify-between h-full px-4 py-4 border-r border-200">
      <TooltipProvider delayDuration={100}>
        <div className="flex flex-col items-center justify-center">
          <Link href="/" passHref legacyBehavior>
            <Image src="/logo.jpg" alt="Project Cover" width={32} height={32} className="cursor-pointer" />
          </Link>

          <div className="flex flex-col py-8 space-y-6">
            <div>
              <Tooltip>
                <Link href={`/${current}/models`} passHref legacyBehavior>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className={`size-8 ${pathname.includes(`/${current}/models`) && "bg-gray-50"}`}
                    >
                      <StackIcon className="size-4" />
                    </Button>
                  </TooltipTrigger>
                </Link>

                <TooltipContent side="right" align="center">
                  Models
                </TooltipContent>
              </Tooltip>
            </div>

            <div>
              <Tooltip>
                <TooltipTrigger asChild>
                  {/* <Link href={`/${current}/pages`} passHref legacyBehavior> */}
                  <div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className={`size-8 ${pathname === `/${current}/pages` && "bg-gray-50"}`}
                      disabled
                    >
                      <FileTextIcon className="size-4" />
                    </Button>
                  </div>
                  {/* </Link> */}
                </TooltipTrigger>
                <TooltipContent side="right" align="center">
                  Pages - Coming Soon
                </TooltipContent>
              </Tooltip>
            </div>

            <div>
              <Tooltip>
                <Link href={`/${current}/media`} passHref legacyBehavior>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className={`size-8 ${pathname === `/${current}/media` && "bg-gray-50"}`}
                    >
                      <ImageIcon className="size-4" />
                    </Button>
                  </TooltipTrigger>
                </Link>
                <TooltipContent side="right" align="center">
                  Media
                </TooltipContent>
              </Tooltip>
            </div>
          </div>
        </div>

        <div>
          <SettingsDropdown admin={admin} pathname={pathname} projects={projects} current={current} />
        </div>
      </TooltipProvider>
    </div>
  );
}
