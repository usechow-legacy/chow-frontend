import {
  IoGridOutline,
  IoAlbumsOutline,
  IoSettingsOutline,
  IoGrid,
} from "react-icons/io5";
import type { Project } from "~/interfaces/projects/project";
import ActionIcon from "./actionIcon";

type Props = {
  project: Project;
};

export default function Sidebar({ project: { id } }: Props) {
  return (
    <div className="inline-block h-full border-r border-gray-94">
      <div className="flex flex-col justify-between h-full px-6 py-6">
        <div className="flex flex-col space-y-10">
          <ActionIcon to={`/projects/${id}/models`} icon={IoGrid} />
          <ActionIcon to={`/projects/${id}/content`} icon={IoAlbumsOutline} />
        </div>
        <div className="flex flex-col">
          <ActionIcon
            to={`/projects/${id}/settings`}
            icon={IoSettingsOutline}
          />
        </div>
      </div>
    </div>
  );
}
