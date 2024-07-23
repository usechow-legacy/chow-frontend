import Statusbar from "@/components/layout/statusbar";

export default function Layout({
  children,
}: {
  children: Readonly<React.ReactNode>;
}) {
  return (
    <div className="flex-1 flex flex-col h-full">
      <Statusbar />
      {children}
    </div>
  );
}
