import { NavLink } from "@remix-run/react";
import {
  ViewGridIcon,
  CollectionIcon,
  PencilIcon,
  CloudIcon,
  PhotographIcon,
  UserGroupIcon,
  CogIcon,
} from "@heroicons/react/solid";
import ActionIcon from "./actionIcon";

export default function Sidebar() {
  return (
    <div className="flex flex-col justify-between py-4">
      <div className="flex flex-col items-center space-y-10">
        <div className="w-10 h-10 bg-accent rounded-lg" />
        <div className="mx-4 space-y-8">
          <ActionIcon to={"/"}>
            <ViewGridIcon className="w-6 h-6" />
          </ActionIcon>

          <ActionIcon to={"/data"}>
            <CollectionIcon className="w-6 h-6" />
          </ActionIcon>

          <ActionIcon to={"/models"}>
            <PencilIcon className="w-6 h-6" />
          </ActionIcon>

          <ActionIcon to={"/endpoints"}>
            <CloudIcon className="w-6 h-6" />
          </ActionIcon>

          <ActionIcon to={"/media"}>
            <PhotographIcon className="w-6 h-6" />
          </ActionIcon>

          <ActionIcon to={"/users"}>
            <UserGroupIcon className="w-6 h-6" />
          </ActionIcon>
        </div>
      </div>
      <div className="flex flex-col items-center space-y-6">
        <ActionIcon to={"/settings"}>
          <CogIcon className="w-6 h-6" />
        </ActionIcon>
        <div className="w-10 h-10 bg-accent rounded-lg overflow-hidden">
          <img src="/propic.png" alt="Propic" />
        </div>
      </div>
    </div>
  );
}
