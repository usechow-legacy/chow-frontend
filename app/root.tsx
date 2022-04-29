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
  return [{ rel: "stylesheet", href: styles }];
}

export const meta: MetaFunction = () => ({
  charset: "utf-8",
  title: "Chow",
  viewport: "width=device-width,initial-scale=1",
});

export default function App() {
  return (
    <html lang="it">
      <head>
        <Meta />
        <Links />
      </head>
      <body className="bg-gray-100">
        <Navbar />
        <div className="flex flex-row">
          <Sidebar />
          <Outlet />
        </div>
        <ScrollRestoration />
        <Scripts />
        <LiveReload />
      </body>
    </html>
  );
}
