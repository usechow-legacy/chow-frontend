import { useFetcher } from "@remix-run/react";
import { useEffect, useState } from "react";
import { PaperPlaneIcon } from "@radix-ui/react-icons";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import useProjectState from "~/store/project.store";
import Spinner from "../core/spinner";
import { Muted, Small } from "../typography";

export default function TeamDialog() {
  const invites = useFetcher();
  const [loading, setLoading] = useState(false);
  const [value, setValue] = useState<string | undefined>();
  const [info, setInfo] = useState<string | undefined>();
  const [error, setError] = useState<string | undefined>();

  const { inviteDialogState } = useProjectState((state) => state);

  useEffect(() => {
    const result = invites.data as any;
    setInfo(undefined);
    setError(undefined);

    if (result && invites.state === "idle") {
      if (result.success) {
        setError(undefined);
        setInfo(`L'utente ${result?.data?.email} è stato invitato con successo!`);
      } else {
        setInfo(undefined);
        setError(result?.error);
      }
    }

    setLoading(invites.state === "submitting" || invites.state === "loading");
  }, [invites]);

  return (
    <Dialog open={inviteDialogState.isOpen} onOpenChange={(isOpen) => inviteDialogState.setIsOpen(isOpen)}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Team</DialogTitle>
          <DialogDescription>Invita i membri del tuo team per poter collaborare.</DialogDescription>
        </DialogHeader>

        <div className="flex items-center space-x-2">
          <div className="grid flex-1 gap-2">
            <Label htmlFor="email" className="sr-only">
              E-mail
            </Label>
            <Input
              id="email"
              placeholder="Indirizzo e-mail"
              value={value}
              onChange={(event) => setValue(event.target.value)}
            />
          </div>
          <Button type="submit" size="icon">
            <span className="sr-only">Invite</span>
            {loading ? <Spinner variant="primary" /> : <PaperPlaneIcon />}
          </Button>
        </div>

        <Separator />

        <DialogFooter className="sm:justify-start">
          <div className="flex flex-col space-y-4">
            <Small>Il tuo team</Small>

            <div className="space-y-4">
              {inviteDialogState.project?.admins.map((admin) => (
                <div className="flex flex-row items-center space-x-2" key={admin.id}>
                  <Avatar key={admin.id} className="w-10 h-10">
                    <AvatarImage src={undefined} />
                    <AvatarFallback>
                      {admin.firstname.charAt(0)}
                      {admin.lastname.charAt(0)}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex flex-col">
                    <Small>{`${admin.firstname} ${admin.lastname}`}</Small>
                    <Muted>{admin.email}</Muted>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
