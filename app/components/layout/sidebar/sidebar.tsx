import {
  HiSquares2X2,
  HiOutlineSquares2X2,
  HiRectangleStack,
  HiOutlineRectangleStack,
  HiOutlinePhoto,
  HiPhoto,
  HiCog6Tooth,
  HiOutlineCog6Tooth,
} from "react-icons/hi2";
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
            defaultIcon={HiOutlineSquares2X2}
            activeIcon={HiSquares2X2}
          />
          <ActionIcon
            to={`/projects/${project.physical_name}/content`}
            defaultIcon={HiOutlineRectangleStack}
            activeIcon={HiRectangleStack}
          />
          <ActionIcon
            to={`/projects/${project.physical_name}/media`}
            defaultIcon={HiOutlinePhoto}
            activeIcon={HiPhoto}
            size={22}
          />
        </div>
        <div className="flex flex-col">
          <ActionIcon
            to={`/projects/${project.physical_name}/settings`}
            defaultIcon={HiOutlineCog6Tooth}
            activeIcon={HiCog6Tooth}
          />
        </div>
      </div>
    </div>
  );
}
