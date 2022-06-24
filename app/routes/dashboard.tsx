import type { MetaFunction } from "@remix-run/node";

export const meta: MetaFunction = () => {
  return {
    title: "Chow | Dashboard",
  };
};

export default function Dashboard() {
  return <div>Dashboard</div>;
}
