"use client";

import { logout } from "@/actions/auth.actions";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Admin } from "@/lib/entities/admin.entity";
import { Project } from "@/lib/entities/project.entity";
import { cn } from "@/lib/utils";
import { ExitIcon, GearIcon, PersonIcon, PlusIcon } from "@radix-ui/react-icons";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SettingsDropdown({
  admin,
  pathname,
  projects,
  current,
}: {
  admin: Admin;
  pathname: string;
  projects: Array<Project>;
  current: string;
}) {
  const router = useRouter();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className={`size-8 ${pathname === `/${current}/settings` && "bg-gray-50"}`}>
          <Avatar>
            <AvatarImage src="" />
            <AvatarFallback>{`${admin.firstname.charAt(0)}${admin.lastname.charAt(0)}`}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent side="right" align="end" className="w-64 text-sm text-gray-900">
        <DropdownMenuLabel className="flex flex-row items-center justify-between text-xs text-gray-500">
          <p>Your Projects</p>
          <TooltipProvider delayDuration={100}>
            <Tooltip>
              <TooltipTrigger>
                <PlusIcon className="cursor-pointer size-3" onClick={() => router.push("/new-project")} />
              </TooltipTrigger>
              <TooltipContent side="right" align="center">
                New Project
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </DropdownMenuLabel>
        <DropdownMenuRadioGroup
          className="flex flex-col py-1 space-y-2 overflow-scroll max-h-36 no-scrollbar"
          onValueChange={(value) => router.push(`/${value}/models`)}
        >
          {projects.map((project) => (
            <DropdownMenuRadioItem
              key={project.id}
              value={project.physicalName}
              className={cn(
                "py-2 px-2 flex flex-row items-center space-x-3 cursor-pointer focus:text-gray-900 focus:bg-gray-50",
                current === project.physicalName && "bg-gray-50"
              )}
            >
              <div className="relative flex items-center justify-center size-8 bg-gray-50">
                {project.logo ? (
                  <Image src={project.logo.path} alt={`${project.logicalName} Logo`} fill className="object-contain" />
                ) : (
                  <span>{project.logicalName.charAt(0).toUpperCase()}</span>
                )}
              </div>

              <div className="flex flex-col w-full">
                <div className="flex flex-row items-center justify-between w-full">
                  <h3 className="font-medium">{project.logicalName}</h3>
                  <div
                    className={cn(
                      "size-3 rounded-full border border-gray-300 transition-all",
                      current === project.physicalName && "border-4 border-gray-900"
                    )}
                  />
                </div>
                <p className="text-xs text-gray-500">#{project.physicalName}</p>
              </div>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>

        <DropdownMenuSeparator />
        <DropdownMenuLabel className="text-xs text-gray-500">Settings</DropdownMenuLabel>

        <div className="flex flex-col space-y-1">
          <Link href={`/${current}/settings`} passHref legacyBehavior>
            <DropdownMenuItem className="flex flex-row space-x-3 cursor-pointer">
              <GearIcon />
              <span>Project Settings</span>
            </DropdownMenuItem>
          </Link>

          {/* <Link href=""> */}
          <DropdownMenuItem className="flex flex-row space-x-3 cursor-pointer" disabled>
            <PersonIcon />
            <span>Account Settings</span>
          </DropdownMenuItem>
          {/* </Link> */}

          <DropdownMenuItem className="flex flex-row space-x-3 cursor-pointer" onClick={() => logout()}>
            <ExitIcon />
            <span>Sign Out</span>
          </DropdownMenuItem>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
