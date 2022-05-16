import type { SVGProps } from "react";
import { NavLink } from "@remix-run/react";

type Props = {
  to: string;
  children: JSX.Element;
};

export default function ActionIcon({ to, children }: Props) {
  return (
    <NavLink
      to={to}
      prefetch="render"
      className={({ isActive }: { isActive: boolean }) =>
        ` h-8 w-8 flex justify-center items-center rounded-lg transition-colors text-white ${
          isActive && "bg-white text-dark"
        }`
      }
    >
      {children}
    </NavLink>
  );
}
