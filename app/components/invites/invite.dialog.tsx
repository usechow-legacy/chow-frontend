import { useEffect, useState } from "react";
import Dialog from "../core/dialog";
import { Label } from "../core/label";
import InputMessage from "../ui/inputMessage";
import Button from "../core/button";
import { useFetcher } from "@remix-run/react";
import Actions from "~/constants/actions.constants";
import useProjectState from "~/store/project.store";
import type { Admin } from "~/interfaces/users.type";

type Props = {
  url: string;
  project: string;
};

export default function InviteDialog({ url, project }: Props) {
  const invites = useFetcher();
  const [loading, setLoading] = useState(false);
  const [value, setValue] = useState<string | undefined>();
  const [info, setInfo] = useState<string | undefined>();
  const [error, setError] = useState<string | undefined>();
  const projects = useProjectState((state) => state.projects);
  const [admins, setAdmins] = useState<Admin[]>([]);

  useEffect(() => {
    if (projects.length > 0) {
      const activeProject = projects.find(
        (currentProject) => currentProject.physicalName === project
      );
      if (activeProject) {
        setAdmins(activeProject.admins);
      }
    }
  }, [project, projects]);

  useEffect(() => {
    const result = invites.data as any;
    setInfo(undefined);
    setError(undefined);

    if (result && invites.state === "idle") {
      if (result?.success) {
        setError(undefined);
        setInfo(
          `L'utente ${result?.data?.email} è stato invitato con successo!`
        );
      } else {
        setInfo(undefined);
        setError(result?.error);
      }
    }

    setLoading(invites.state === "submitting" || invites.state === "loading");
  }, [invites]);

  return (
    <Dialog title="Invita nuovi membri">
      <invites.Form method="POST" action="/invites" className="space-y-6">
        <input type="hidden" name="project" value={project} />
        <div className="w-528">
          <Label>
            <div className="flex flex-row justify-center">Indirizzo email</div>
          </Label>
          <div
            className={`flex flex-row items-center p-1 pl-4 border border-gray-84 rounded-lg ${
              loading && "bg-gray-94"
            }`}
          >
            <input
              disabled={loading}
              type="email"
              name="email"
              placeholder="john@usechow.com"
              value={value ?? ""}
              onChange={(e) => setValue(e.target.value)}
              className={`w-full outline-none bg-transparent placeholder:text-gray-40 text-sm ${
                loading && "text-gray"
              }`}
            />
            <Button
              type="submit"
              name="action"
              value={Actions.SEND_INVITES}
              loading={loading}
            >
              Invita
            </Button>
          </div>

          <div className="pt-1">
            {info && <InputMessage error={info} type="info" />}
            {error && <InputMessage error={error} type="error" />}
          </div>
        </div>

        <div className="flex flex-col space-y-4">
          <h4 className="text-sm font-medium">Il tuo team</h4>

          <div className="space-y-4">
            {admins.map((admin) => (
              <div
                className="flex flex-row items-center space-x-4"
                key={admin.id}
              >
                <div className="flex flex-row items-center justify-center text-sm font-medium rounded-lg bg-gray-94 w-9 h-9">
                  {`${admin.firstname.charAt(0)}${admin.lastname.charAt(0)}`}
                </div>
                <div className="flex flex-col">
                  <h4 className="text-sm font-medium">{`${admin.firstname} ${admin.lastname}`}</h4>
                  <p className="text-xs text-opacity-70">{admin.email}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </invites.Form>
    </Dialog>
  );
}
