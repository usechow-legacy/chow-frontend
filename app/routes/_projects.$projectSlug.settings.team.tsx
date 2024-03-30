import { PlusIcon } from "@radix-ui/react-icons";
import { LoaderFunction, json } from "@remix-run/node";
import { Heading, Muted, Paragraph } from "~/components/typography";
import { Button } from "~/components/ui/button";
import { Separator } from "~/components/ui/separator";
import { Admin } from "~/interfaces/common/admin";
import { getAdmins } from "~/services/projects.service";
import { getAccessTokenAndPayload } from "~/utils/session.server";

type Loader = {
  success: boolean;
  admins: Array<Admin>;
};

export const loader: LoaderFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const response = await getAdmins({ token: accessToken, project: params.projectSlug! });
  if (!response.success) {
    return json<Loader>({ success: false, admins: [] });
  }

  return json<Loader>({ success: true, admins: response.data });
};

export default function TeamSettings() {
  return (
    <div className="p-4 space-y-8">
      <div className="flex flex-row items-center justify-between">
        <div>
          <Heading>Team Settings</Heading>
          <Muted>Here you can manage your team members and their roles.</Muted>
        </div>

        <Button variant="outline" className="text-foreground gap-1.5">
          <PlusIcon />
          Add team mebmber
        </Button>
      </div>

      <Separator />

      <div className="grid grid-cols-9 gap-x-4">
        <div className="col-span-3">
          <Paragraph>Active members</Paragraph>
          <Muted>Add or remove team members, and manage their roles and permissions.</Muted>
        </div>

        <div className="col-span-6">ciao</div>
      </div>
    </div>
  );
}
