import { Outlet } from "@remix-run/react";

export const meta = () => {
  return {
    title: "Chow | Models",
  };
};

export default function Models() {
  return (
    <div className="flex flex-row h-full bg-gray-94">
      <Outlet />
    </div>
  );
}
