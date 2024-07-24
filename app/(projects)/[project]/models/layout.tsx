import Sidebar from "@/app/(projects)/[project]/models/components/sidebar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-full w-full flex flex-row">
      <Sidebar />
      {children}
    </div>
  );
}
