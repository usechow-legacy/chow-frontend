import type { UserType } from "~/interfaces/common";
import { useNavigate, useParams } from "@remix-run/react";
import { BellIcon, SunIcon } from "@radix-ui/react-icons";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../../ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import CMDK from "./CMDK";
import { Heading, Muted } from "~/components/typography";
import { useEffect, useState } from "react";
import { cn } from "~/lib/utils";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ProjectType } from "~/interfaces/projects.type";

type Props = {
  user: UserType;
  projects: Array<ProjectType>;
};

export default function Statusbar({ user, projects }: Props) {
  const navigate = useNavigate();
  const params = useParams();

  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || e.key === "/") {
        if (
          (e.target instanceof HTMLElement && e.target.isContentEditable) ||
          e.target instanceof HTMLInputElement ||
          e.target instanceof HTMLTextAreaElement ||
          e.target instanceof HTMLSelectElement
        ) {
          return;
        }

        e.preventDefault();
        setIsOpen((isOpen) => !isOpen);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  return (
    <div className="flex flex-row items-center justify-between px-4 py-3 border-b border-muted">
      <div className="flex flex-row items-center space-x-4">
        <div className="cursor-pointer" onClick={() => navigate("/")}>
          <Heading>chow</Heading>
        </div>
        {params?.projectSlug && (
          <div className="px-4">
            <Select
              defaultValue={params.projectSlug}
              onValueChange={(value) => {
                navigate(`/${value}/models/content`);
              }}
            >
              <SelectTrigger className="w-72">
                <SelectValue placeholder="Select project" />
              </SelectTrigger>
              <SelectContent>
                {projects.map((project) => (
                  <SelectItem key={project.id} value={project.physicalName}>
                    <div className="flex flex-row items-center justify-center space-x-2">
                      <img
                        src={project.logo.path}
                        alt={project.logicalName}
                        className="object-contain h-4 aspect-video"
                      />
                      <span>{project.logicalName}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </div>
      <div className="flex flex-row items-center space-x-8">
        <div className="flex flex-row items-center space-x-4">
          {/* <div className="flex flex-row space-x-1">
            <Popover>
              <PopoverTrigger asChild>
                <Button size="icon" variant="ghost">
                  <BellIcon />
                </Button>
              </PopoverTrigger>

              <PopoverContent className="flex flex-col mr-4 w-96">
                <Heading>Le mie notifiche</Heading>
                <Muted>Non hai ricevuto nessuna notifica.</Muted>
              </PopoverContent>
            </Popover>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button size="icon" variant="ghost">
                  <SunIcon />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem
                  onClick={() => {
                    throw new Error("Theme switcher not implemented yet.");
                  }}
                  className="cursor-pointer"
                >
                  Chiaro
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => {
                    throw new Error("Theme switcher not implemented yet.");
                  }}
                  className="cursor-pointer"
                >
                  Scuro
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => {
                    throw new Error("Theme switcher not implemented yet.");
                  }}
                  className="cursor-pointer"
                >
                  Sistema
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div> */}

          {/* <Button
            variant="outline"
            className={cn(
              "relative h-8 w-full justify-start rounded-[0.5rem] bg-background text-sm font-normal text-muted-foreground shadow-none sm:pr-12 md:w-40 lg:w-64",
            )}
            onClick={() => setIsOpen(true)}
          >
            <span className="hidden lg:inline-flex">Cerca...</span>
            <span className="inline-flex lg:hidden">Cerca...</span>
            <kbd className="pointer-events-none absolute right-[0.3rem] top-[0.3rem] hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
              <span className="text-xs">CMD</span>K
            </kbd>
          </Button>
          <CMDK isOpen={isOpen} setIsOpen={setIsOpen} /> */}

          <DropdownMenu>
            <DropdownMenuTrigger className="outline-none">
              <Avatar>
                <AvatarImage src={undefined} />
                <AvatarFallback>{`${user.firstname.charAt(0)}${user.lastname.charAt(0)}`}</AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() => {
                  throw new Error("Profile page not implemented yet.");
                }}
                className="cursor-pointer"
              >
                Account
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate("/auth/logout")} className="cursor-pointer">
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}
