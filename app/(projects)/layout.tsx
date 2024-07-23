import Statusbar from "@/components/layout/statusbar";

export default function Layout({
  children,
}: {
  children: Readonly<React.ReactNode>;
}) {
  return (
    <div>
      <Statusbar />
      {children}
    </div>
  );
}
