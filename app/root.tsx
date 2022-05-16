import type { MetaFunction } from "@remix-run/node";
import {
  Links,
  LiveReload,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "@remix-run/react";
import { Navbar, Sidebar } from "./components/layout";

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
  "theme-color": "white",
});

export default function App() {
  return (
    <html lang="it">
      <head>
        <Meta />
        <Links />
      </head>
      <body className="bg-primary">
        <div className="h-screen flex flex-col">
          <div className="flex flex-row grow">
            <Sidebar />
            <div className="h-full w-full bg-white rounded-l-2xl overflow-hidden">
              <Outlet />
            </div>
          </div>
        </div>
        <ScrollRestoration />
        <Scripts />
        <LiveReload />
      </body>
    </html>
  );
}
