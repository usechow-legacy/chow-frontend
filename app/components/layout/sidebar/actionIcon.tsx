import { NavLink } from "@remix-run/react";
import type { IconType } from "react-icons";

type Props = {
  to: string;
  defaultIcon: IconType;
  activeIcon: IconType;
};

export default function ActionIcon({ to, defaultIcon, activeIcon }: Props) {
  const PassedDefaultIcon = defaultIcon;
  const PassedActiveIcon = activeIcon;

  return (
    <NavLink
      to={to}
      // prefetch="render"
      className={({ isActive }: { isActive: boolean }) =>
        `hover:text-black hover:bg-neutral-100 rounded-lg ${
          isActive ? "text-black bg-neutral-100" : "text-neutral-500"
        }`
      }
    >
      {({ isActive }: { isActive: boolean }) =>
        isActive ? (
          <PassedActiveIcon size={24} />
        ) : (
          <PassedDefaultIcon size={24} />
        )
      }
    </NavLink>
  );
}
