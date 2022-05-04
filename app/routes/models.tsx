import { Outlet, useLoaderData } from "@remix-run/react";
import { Plus } from "react-feather";
import { NavLink } from "react-router-dom";

export const meta = () => {
  return {
    title: "Chow | Models",
  };
};

export const loader = () => {
  return [{ id: 1, logicName: "Event", physicName: "event" }];
};

export default function Models() {
  const models = useLoaderData();

  return (
    <div className="flex flex-row h-full shadow-2xl">
      <div className="w-64 h-screen border-r border-gray-100 py-8 px-8 bg-white">
        <div className="flex flex-row items-center justify-between">
          <h4 className="font-medium">Models</h4>
          <button
            className="text-black border p-1 rounded-md 
              transition-all hover:bg-black hover:text-white hover:border-white
              active:scale-90"
          >
            <Plus size={16} />
          </button>
        </div>
        <div className="h-8" />
        <div>
          {models.map(
            ({
              id,
              logicName,
              physicName,
            }: {
              id: number;
              logicName: string;
              physicName: string;
            }) => (
              <NavLink key={id} to={`/models/${physicName}`}>
                {logicName}
              </NavLink>
            )
          )}
        </div>
      </div>
      <Outlet />
    </div>
  );
}
