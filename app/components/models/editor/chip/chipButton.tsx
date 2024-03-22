import { NavLink } from "@remix-run/react";

type Props = { to: string; text: string; active?: boolean };

export default function EditorChipButton({ to, text, active = false }: Props) {
  return (
    <NavLink
      to={to}
      className={({ isActive }: { isActive: boolean }) =>
        `w-full flex items-center justify-center px-10 p-1 rounded cursor-pointer transition-all ${
          isActive ? "bg-white" : "hover:bg-zinc-950 hover:bg-opacity-5"
        }`
      }
    >
      <p className={`text-sm ${active && "font-medium"}`}>{text}</p>
    </NavLink>
  );
}
