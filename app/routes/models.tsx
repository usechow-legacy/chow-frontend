import { Outlet } from "@remix-run/react";

export const meta = () => {
  return {
    title: "Chow | Models",
  };
};

export default function Models() {
  return (
    <div className="flex flex-row h-full">
      <Outlet />
    </div>
  );
}
