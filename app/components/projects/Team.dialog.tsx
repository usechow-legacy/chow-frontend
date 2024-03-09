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
import { useToast } from "@/components/ui/use-toast";
import useProjectState from "~/store/project.store";
import Spinner from "../core/spinner";
import { Error, Muted, Small } from "../typography";
import Actions from "~/constants/actions.constants";

export default function TeamDialog() {
  const invites = useFetcher();
  const [loading, setLoading] = useState(false);
  const [value, setValue] = useState<string>("");
  const [error, setError] = useState<string | undefined>();

  const { inviteDialogState } = useProjectState((state) => state);
  const { toast } = useToast();

  useEffect(() => {
    const result = invites.data as { success: boolean; error: string; data: { email: string } };
    setError(undefined);

    if (result && invites.state === "idle") {
      if (result.success) {
        setError(undefined);
        toast({
          title: "Utente invitato con successo",
          description: `L'utente ${result?.data?.email} è stato invitato con successo!`,
        });
      } else {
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

        <invites.Form method="POST" action="/invites">
          <input type="hidden" name="action" value={Actions.SEND_INVITES} />
          <input type="hidden" name="project" value={inviteDialogState.project?.physicalName} />
          <input type="hidden" name="email" value={value} />

          <div>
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
            <Error>{error}</Error>
          </div>
        </invites.Form>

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
