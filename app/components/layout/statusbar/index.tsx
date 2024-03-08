import type { UserType } from "~/interfaces/common";
import Logo from "~/components/ui/logo";
import { useNavigate } from "@remix-run/react";
import { BellIcon, SunIcon } from "@radix-ui/react-icons";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../../ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import CMDK from "./CMDK";
import { Heading, Muted } from "~/components/typography";

type Props = {
  user: UserType;
};

export default function Statusbar({ user }: Props) {
  const navigate = useNavigate();

  return (
    <div className="flex flex-row items-center justify-between px-4 py-3 border-b border-gray-94">
      <div className="flex flex-row items-center space-x-2">
        <div className="cursor-pointer" onClick={() => navigate("/")}>
          <Logo size="sm" />
        </div>
        <div className="text-lg font-semibold">Chow</div>
      </div>
      <div className="flex flex-row items-center space-x-8">
        <div className="flex flex-row items-center space-x-4">
          <div className="flex flex-row space-x-1">
            <Popover>
              <PopoverTrigger className="cursor-pointer">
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
              <DropdownMenuTrigger>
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
          </div>

          <Input placeholder="Cerca... ⌘ K" />
          <CMDK />

          <DropdownMenu>
            <DropdownMenuTrigger>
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
                Profilo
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
