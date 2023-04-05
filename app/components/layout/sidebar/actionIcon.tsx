import { NavLink } from "@remix-run/react";
import type { IconType } from "react-icons";

type Props = {
  to: string;
  defaultIcon: IconType;
  activeIcon: IconType;
  size?: number;
};

export default function ActionIcon({
  to,
  defaultIcon,
  activeIcon,
  size = 24,
}: Props) {
  const PassedDefaultIcon = defaultIcon;
  const PassedActiveIcon = activeIcon;

  return (
    <NavLink
      to={to}
      // prefetch="render"
      className={({ isActive }: { isActive: boolean }) =>
        `hover:text-black hover:bg-neutral-100 flex justify-center items-center ${
          isActive ? "text-black bg-neutral-100" : "text-neutral-500"
        }`
      }
    >
      {({ isActive }: { isActive: boolean }) =>
        isActive ? (
          <PassedActiveIcon size={size} />
        ) : (
          <PassedDefaultIcon size={size} />
        )
      }
    </NavLink>
  );
}
