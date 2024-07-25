import Sidebar from "@/app/(projects)/[project]/models/components/sidebar";

export default function Layout({ children, params }: { children: React.ReactNode; params: { project: string } }) {
  return (
    <div className="h-full w-full flex flex-row">
      <Sidebar project={params.project} />
      {children}
    </div>
  );
}
