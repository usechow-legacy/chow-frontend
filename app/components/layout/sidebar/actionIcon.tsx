import { NavLink } from "@remix-run/react";
import type { IconType } from "react-icons";

type Props = {
  to: string;
  icon: IconType;
};

export default function ActionIcon({ to, icon }: Props) {
  const PassedIcon = icon;

  return (
    <NavLink
      to={to}
      prefetch="render"
      className={({ isActive }: { isActive: boolean }) =>
        `m-3 p-3 hover:text-black hover:bg-neutral-100 rounded-lg ${
          isActive ? "text-black bg-neutral-100" : "text-neutral-500"
        }`
      }
    >
      <PassedIcon size={24} />
    </NavLink>
  );
}
