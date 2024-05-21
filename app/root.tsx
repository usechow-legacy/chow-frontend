import type { MetaFunction } from "@remix-run/node";
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "@remix-run/react";
import { Toaster } from "~/components/ui/toaster";
import { TooltipProvider } from "~/components/ui/tooltip";

import "./tailwind.css";

export function links() {
  return [
    {
      rel: "icon",
      href: "/favicon.ico",
      type: "image/png",
    },
  ];
}

export const meta: MetaFunction = () => [
  {
    charset: "utf-8",
    title: "Chow",
    viewport: "width=device-width,initial-scale=1",
  },
];

export function ErrorBoundary() {
  return (
    <html>
      <head>
        <title>Si è verificato un errore | Chow</title>
        <Meta />
        <Links />
      </head>
      <body>
        <div className="flex items-center justify-center h-screen">
          <h1>Si è verificato un errore</h1>
        </div>
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <html lang="it" className="w-full h-full">
      <head>
        <Meta />
        <Links />
      </head>
      <body className="w-full h-full select-none">
        <TooltipProvider delayDuration={0}>
          <Outlet />
        </TooltipProvider>
        <ScrollRestoration />
        <Scripts />
        <Toaster />
      </body>
    </html>
  );
}
