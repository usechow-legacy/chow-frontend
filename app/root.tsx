import type { MetaFunction } from "@remix-run/node";
import {
  Links,
  LiveReload,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "@remix-run/react";

import stylesheet from "~/tailwind.css";

export function links() {
  return [
    {
      rel: "icon",
      href: "/favicon.ico",
      type: "image/png",
    },
    { rel: "stylesheet", href: stylesheet },
  ];
}

export const meta: MetaFunction = () => [
  {
    charset: "utf-8",
    title: "Chow",
    viewport: "width=device-width,initial-scale=1",
  },
];

export default function App() {
  return (
    <html lang="it" className="w-full h-full">
      <head>
        <Meta />
        <Links />
      </head>
      <body className="w-full h-full select-none">
        <Outlet />
        <ScrollRestoration />
        <Scripts />
        <LiveReload />
      </body>
    </html>
  );
}
