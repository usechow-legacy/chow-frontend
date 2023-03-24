import {
  IoAlbumsOutline,
  IoSettingsOutline,
  IoGrid,
  IoGridOutline,
  IoAlbums,
  IoSettings,
} from "react-icons/io5";
import type { ProjectRawType } from "~/interfaces/projects.type";
import ActionIcon from "./actionIcon";

type Props = {
  project: ProjectRawType;
};

export default function Sidebar({ project }: Props) {
  return (
    <div className="inline-block h-full border-r border-gray-94">
      <div className="flex flex-col justify-between h-full px-6 py-6">
        <div className="flex flex-col space-y-10">
          <ActionIcon
            to={`/projects/${project.physical_name}/editor`}
            defaultIcon={IoGridOutline}
            activeIcon={IoGrid}
          />
          <ActionIcon
            to={`/projects/${project.physical_name}/content`}
            defaultIcon={IoAlbumsOutline}
            activeIcon={IoAlbums}
          />
        </div>
        <div className="flex flex-col">
          <ActionIcon
            to={`/projects/${project.physical_name}/settings`}
            defaultIcon={IoSettingsOutline}
            activeIcon={IoSettings}
          />
        </div>
      </div>
    </div>
  );
}
