import Statusbar from "@/components/layout/statusbar";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects | Chow",
};

export default function Layout({ children }: { children: Readonly<React.ReactNode> }) {
  return (
    <div className="flex-1 flex flex-col h-full">
      <Statusbar />
      {children}
    </div>
  );
}
