// import { PlusCircleIcon } from "@heroicons/react/outline";
import type { LoaderFunction } from "@remix-run/node";
import { Outlet } from "@remix-run/react";
import { requireUserToken } from "~/utils/session.server";

export const meta = () => {
  return {
    title: "Chow | Models",
  };
};

export const loader: LoaderFunction = async ({ request }) => {
  const token = await requireUserToken(request);
  return token;
};

export default function Models() {
  return (
    <div className="flex flex-row h-full bg-gray-100">
      <div className="w-full flex flex-row">
        <div className="w-80 h-full p-4">
          <h1 className="text-2xl font-semibold text-dark">Modelli</h1>
          <div className="h-4" />
          <div>
            <div className="flex flex-col space-y-2">
              <div className="flex flex-row justify-between items-center">
                <h4 className="text-xs font-semibold">BLOG</h4>
                {/* <PlusCircleIcon className="w-4 h-4 cursor-pointer" /> */}
              </div>
              <div className="flex flex-col space-y-4">
                <div className="bg-white py-2 px-4 rounded-lg">
                  <p className="font-medium text-primary">Articolo</p>
                </div>
                <div className="py-2 px-4 rounded-lg">
                  <p className="">Categoria</p>
                </div>
              </div>
            </div>
            <div className="h-8" />
            <div className="flex flex-col space-y-2">
              <div className="flex flex-row justify-between items-center">
                <h4 className="text-xs font-semibold">PERCORSO</h4>
                {/* <PlusCircleIcon className="w-4 h-4 cursor-pointer" /> */}
              </div>
              <div className="flex flex-col space-y-4">
                <div className="py-2 px-4 rounded-lg">
                  <p className="">Percorso</p>
                </div>
                <div className="py-2 px-4 rounded-lg">
                  <p className="">Video</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full h-full bg-white rounded-l-2xl">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
