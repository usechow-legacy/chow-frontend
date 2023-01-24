import { NavLink } from "@remix-run/react";

type Props = {
  label: string;
  slug: string;
};

export default function SectionModel({ label, slug }: Props) {
  return (
    <NavLink to={slug}>
      {({ isActive }) => (
        <div
          className={`text-sm px-4 w-64 py-2 rounded transition-colors cursor-pointer ${
            isActive ? "bg-gray-94" : "hover:bg-gray-94 hover:bg-opacity-50"
          }`}
        >
          {label}
        </div>
      )}
    </NavLink>
  );
}
