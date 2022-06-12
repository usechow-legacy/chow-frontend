import type { MetaFunction } from "@remix-run/node";
import {
  Links,
  LiveReload,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "@remix-run/react";
import { Sidebar } from "./components/layout";

import styles from "./styles/app.css";

export function links() {
  return [
    {
      rel: "icon",
      href: "/favicon.ico",
      type: "image/png",
    },
    { rel: "stylesheet", href: styles },
  ];
}

export const meta: MetaFunction = () => ({
  charset: "utf-8",
  title: "Chow",
  viewport: "width=device-width,initial-scale=1",
});

export default function App() {
  return (
    <html lang="it" className="w-full h-full">
      <head>
        <Meta />
        <Links />
      </head>
      <body className="w-full h-full">
        <Outlet />
        <ScrollRestoration />
        <Scripts />
        <LiveReload />
      </body>
    </html>
  );
}
