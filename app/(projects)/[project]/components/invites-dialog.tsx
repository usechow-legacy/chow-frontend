import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTrigger } from "@/components/ui/dialog";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Admin } from "@/lib/entities/admin.entity";

export function InvitesDialog({ admins }: { admins: Array<Admin> }) {
  return (
    <Dialog>
      <Tooltip>
        <DialogTrigger asChild>
          <TooltipTrigger asChild>
            <div className="flex flex-col max-h-40">
              {admins.map((admin, key) => (
                <Button
                  variant="ghost"
                  size="icon"
                  key={key}
                  className="overflow-hidden last:overflow-visible hover:overflow-visible"
                >
                  <Avatar>
                    <AvatarImage src="" />
                    <AvatarFallback>{`${admin.firstname.charAt(0)}${admin.lastname.charAt(0)}`}</AvatarFallback>
                  </Avatar>
                </Button>
              ))}
            </div>
          </TooltipTrigger>
        </DialogTrigger>
        <TooltipContent side="right" align="center">
          Project invites
        </TooltipContent>
      </Tooltip>
      <DialogContent>
        <DialogHeader>Invite new members</DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
