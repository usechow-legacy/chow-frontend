import type { MetaFunction } from "@remix-run/node";
import {
  Links,
  LiveReload,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "@remix-run/react";
import {
  Grid,
  Edit,
  Users,
  Mail,
  Image,
  Plus,
  Search,
  ChevronDown,
} from "react-feather";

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
      <body>
        <div className="flex flex-row bg-gray-50">
          <div className="flex flex-row shadow-sm">
            <div className="h-screen inline-block border-r bg-white">
              <div className="flex flex-col items-center my-8">
                <div className="w-8 h-8 bg-blue-400 rounded-lg" />
                <div className="h-16" />
                <div>
                  <div className="m-4 p-4 rounded-lg">
                    <Grid />
                  </div>
                  <div className="m-4 p-4 rounded-lg bg-blue-100">
                    <Edit className="text-blue-700" />
                  </div>
                  <div className="m-4 p-4 rounded-lg">
                    <Users />
                  </div>
                  <div className="m-4 p-4 rounded-lg">
                    <Image />
                  </div>
                </div>
              </div>
            </div>
            <div className="w-64 h-screen 50 border-r py-8 px-8 bg-white">
              <div className="flex flex-row items-center justify-between">
                <h4 className="font-medium">Models</h4>
                <button
                  className="text-blue-700 bg-blue-100 p-1 rounded-md 
              transition-all hover:bg-blue-200 hover:text-blue-900
              active:scale-90"
                >
                  <Plus size={18} />
                </button>
              </div>
              <div className="h-8" />
              <div>
                <div>Event</div>
              </div>
            </div>
          </div>
          <div className="w-full min-h-screen">
            <div className="flex flex-row items-center justify-between pb-6 mt-8 mx-16 border-b">
              <h3 className="text-xl font-medium">Event Model</h3>
              <div className="flex flex-row space-x-4">
                <div>
                  <div className="flex flex-row items-center space-x-2 bg-gray-200 h-10 rounded-lg px-4">
                    <Search size={18} className="text-gray-700" />
                    <input
                      type="search"
                      name="search"
                      id="search"
                      placeholder="Cerca..."
                      className="bg-transparent outline-none placeholder:text-gray-700"
                    />
                  </div>
                </div>
                <div className="flex flex-row items-center space-x-4">
                  <div className="w-10 h-10 bg-gray-200 rounded-lg" />
                  <div>
                    <h4 className="font-medium">Devon Lane</h4>
                    <h5 className="text-xs text-gray-500">Admin</h5>
                  </div>
                  <div>
                    <ChevronDown size={20} />
                  </div>
                </div>
              </div>
            </div>
            <Outlet />
          </div>
        </div>
        <ScrollRestoration />
        <Scripts />
        <LiveReload />
      </body>
    </html>
  );
}
