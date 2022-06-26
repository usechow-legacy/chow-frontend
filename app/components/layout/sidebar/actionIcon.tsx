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
        `m-3 p-3 text-neutral-500 hover:text-black hover:bg-neutral-100 rounded-lg ${
          isActive && "text-black"
        }`
      }
    >
      <PassedIcon size={24} />
    </NavLink>
  );
}
