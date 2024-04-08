import { NavLink, Outlet, useParams } from "@remix-run/react";
import { Heading } from "~/components/typography";
import { buttonVariants } from "~/components/ui/button";
import { cn } from "~/lib/utils";

const links = [
  {
    name: "Project",
    to: "/settings",
  },
  {
    name: "Team",
    to: "/settings/team",
  },
  {
    name: "Billing",
    to: "/settings/billing",
  },
];

export default function Settings() {
  const params = useParams();

  return (
    <div className="flex flex-row w-full h-full">
      <div className="flex flex-col h-full px-4 pt-4 space-y-4 border-r border-r-muted min-w-[320px]">
        <Heading>Settings</Heading>

        <div className="flex flex-col w-full space-y-2">
          {links.map((link) => (
            <NavLink
              end
              key={link.to}
              to={`/${params.projectSlug}${link.to}`}
              className={({ isActive }) =>
                cn(
                  buttonVariants({ variant: "ghost" }),
                  "justify-start font-normal",
                  isActive ? "bg-muted hover:bg-muted" : "hover:bg-transparent hover:underline",
                )
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      </div>

      <Outlet />
    </div>
  );
}
