import { useState } from "react";
import Dialog from "../core/dialog";
import { Label } from "../core/label";
import InputMessage from "../ui/inputMessage";
import Button from "../core/button";
import { useFetcher } from "@remix-run/react";
import Actions from "~/constants/actions.constants";

type Props = {
  url: string;
  project: string;
};

export default function InviteDialog({ url, project }: Props) {
  const fetcher = useFetcher();
  const [disabled, setDisabled] = useState(false);
  const [value, setValue] = useState<string | undefined>();
  const [error, setError] = useState<string | undefined>();

  return (
    <Dialog url={url} title="Invita nuovi membri">
      <fetcher.Form method="POST" className="space-y-6">
        <input type="hidden" name="project" value={project} />
        <div className="w-528">
          <Label>
            <div className="flex flex-row justify-center">
              Indirizzo email
              {/* <Help text={info} /> */}
            </div>
          </Label>
          <div
            className={`flex flex-row items-center p-1 pl-4 border border-gray-84 rounded-lg ${
              disabled && "bg-gray-94"
            }`}
          >
            <input
              disabled={disabled}
              type="email"
              name="email"
              placeholder="john@usechow.com"
              value={value ?? ""}
              onChange={(e) => setValue(e.target.value)}
              className={`w-full outline-none bg-transparent placeholder:text-gray-40 text-sm ${
                disabled && "text-gray"
              }`}
            />
            <Button type="submit" name="action" value={Actions.READ_INVITES}>
              Invita
            </Button>
          </div>

          <InputMessage error={error} type="error" />
        </div>

        <div className="flex flex-col space-y-4">
          <h4 className="text-sm font-medium">Il tuo team</h4>

          <div className="flex flex-row items-center space-x-4">
            <div className="h-10 w-10 bg-gray-94 rounded-lg"></div>
            <div className="flex flex-col">
              <h4 className="text-sm font-medium">John Doe</h4>
              <p className="text-xs text-opacity-70">john@usechow.com</p>
            </div>
          </div>
        </div>
      </fetcher.Form>
    </Dialog>
  );
}
