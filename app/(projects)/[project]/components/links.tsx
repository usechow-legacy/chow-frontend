"use client";

import { Button } from "@/components/ui/button";
import { FileTextIcon, GearIcon, ImageIcon, StackIcon } from "@radix-ui/react-icons";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export default function Links({ current }: { current: string }) {
  const pathname = usePathname();

  return (
    <div className="flex flex-col justify-between h-full px-4 py-4 border-r border-r-tertiary">
      <TooltipProvider delayDuration={100}>
        <div className="flex flex-col items-center justify-center">
          <div className="flex flex-col space-y-6 text-dark-gray">
            <div>
              <Tooltip>
                <Link href={`/${current}/models`} passHref legacyBehavior>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className={`size-8 ${pathname.includes(`/${current}/models`) && "text-white bg-tertiary"}`}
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
                      className={`size-8 ${pathname === `/${current}/pages` && "text-white bg-tertiary"}`}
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
                      className={`size-8 ${pathname === `/${current}/media` && "text-white bg-tertiary"}`}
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
          <div>
            <Tooltip>
              <Link href={`/${current}/settings`} passHref legacyBehavior>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className={`text-dark-gray hover:text-white size-8 ${pathname === `/${current}/settings` && "text-white bg-tertiary"}`}
                  >
                    <GearIcon className="size-4" />
                  </Button>
                </TooltipTrigger>
              </Link>
              <TooltipContent side="right" align="center">
                Project settings
              </TooltipContent>
            </Tooltip>
          </div>
        </div>
      </TooltipProvider>
    </div>
  );
}
