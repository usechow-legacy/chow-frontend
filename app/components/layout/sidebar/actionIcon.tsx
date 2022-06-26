import { NavLink } from "@remix-run/react";
import type { Icon } from "iconsax-react";

type Props = {
  to: string;
  icon: Icon;
};

export default function ActionIcon({ to, icon }: Props) {
  const PassedIcon = icon;

  return (
    <NavLink
      to={to}
      prefetch="render"
      className={({ isActive }: { isActive: boolean }) =>
        `py-4 px-6 text-neutral-500 ${isActive && "text-black"}`
      }
    >
      <PassedIcon size={24} />
    </NavLink>
  );
}
