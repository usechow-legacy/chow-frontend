import { inviteAdmin } from "@/actions/invites.actions";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import Heading from "@/components/ui/heading";
import { Input } from "@/components/ui/input";
import Spinner from "@/components/ui/spinner";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Admin } from "@/lib/entities/admin.entity";
import { inviteAdminSchema } from "@/schemas/invites.schemas";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import { CheckIcon, PlusIcon } from "@radix-ui/react-icons";
import { toast } from "sonner";

export function InvitesDialog({ admins, projectPhysicalName }: { admins: Array<Admin>; projectPhysicalName: string }) {
  const {
    form,
    handleSubmitWithAction,
    resetFormAndAction,
    action: { isExecuting },
  } = useHookFormAction(inviteAdmin.bind(null, projectPhysicalName), valibotResolver(inviteAdminSchema), {
    formProps: {
      mode: "onSubmit",
      defaultValues: {
        email: "",
      },
    },
    actionProps: {
      onExecute: (data) => {
        console.log("form submitted", data, projectPhysicalName);
      },
      onSuccess: () => {
        toast("Invited!", { description: "User invited successfully." });
      },
      onError: (data) => {
        console.log({ data });
        if (!data.error.validationErrors && data.error.serverError) {
          toast("Error occurred", { description: "An error occured while inviting the user. Please try again later." });
        }
      },
    },
  });

  return (
    <Dialog>
      <Tooltip>
        <DialogTrigger asChild>
          <TooltipTrigger asChild>
            <div className="flex flex-col">
              <Avatar>
                <AvatarFallback>
                  <PlusIcon />
                </AvatarFallback>
              </Avatar>
              {admins.slice(0, 3).map((admin, key) => (
                <Avatar key={key}>
                  <AvatarImage src="" />
                  <AvatarFallback>{`${admin.firstname.charAt(0)}${admin.lastname.charAt(0)}`}</AvatarFallback>
                </Avatar>
              ))}
            </div>
          </TooltipTrigger>
        </DialogTrigger>
        <TooltipContent side="right" align="center">
          Project invites
        </TooltipContent>
      </Tooltip>
      <DialogContent>
        <Form {...form}>
          <form onSubmit={handleSubmitWithAction}>
            <DialogHeader className="p-4 space-x-4 flex flex-row items-center">
              <div className="space-y-1">
                <DialogTitle>Invite new members</DialogTitle>
              </div>
            </DialogHeader>
            <div className="p-4 space-y-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input className="w-full" placeholder="john@usechow.com" disabled={isExecuting} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormMessage>{form.formState.errors.root?.message}</FormMessage>
              <Button type="submit" className="space-x-1 w-full" disabled={isExecuting}>
                {isExecuting && <Spinner />}
                <span>Invite</span>
              </Button>
            </div>
            <div className="p-4 space-y-4 mb-1">
              <span className="text-sm">Your team</span>
              {admins.map((admin, key) => (
                <div key={key} className="flex gap-x-3">
                  <Avatar>
                    <AvatarImage src="" />
                    <AvatarFallback>{`${admin.firstname.charAt(0)}${admin.lastname.charAt(0)}`}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold">{`${admin.firstname} ${admin.lastname}`}</span>
                    <span className="text-xs font-extralight">{admin.email}</span>
                  </div>
                </div>
              ))}
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
