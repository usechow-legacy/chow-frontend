import {
  Element3,
  Layer,
  Edit2,
  Cloud,
  Image,
  Profile2User,
  Setting2,
} from "iconsax-react";
import type { Project } from "~/interfaces/projects/project";
import ActionIcon from "./actionIcon";

type Props = {
  project: Project;
};

export default function Sidebar({ project: { id } }: Props) {
  return (
    <div className="inline-block h-full border-r">
      <div className="flex flex-col justify-between h-full">
        <div className="flex flex-col mt-4">
          <ActionIcon to={`/${id}/`} icon={Element3} />
          <ActionIcon to={`/${id}/data`} icon={Layer} />
          <ActionIcon to={`/${id}/models`} icon={Edit2} />
          <ActionIcon to={`/${id}/handlers`} icon={Cloud} />
          <ActionIcon to={`/${id}/media`} icon={Image} />
          <ActionIcon to={`/${id}/users`} icon={Profile2User} />
        </div>
        <div className="flex flex-col mb-4">
          <ActionIcon to={`/${id}/settings`} icon={Setting2} />
        </div>
      </div>
    </div>
  );
}
