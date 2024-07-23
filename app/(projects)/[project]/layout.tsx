import Links from "./components/links";

export default function Layout({
  params,
  children,
}: {
  params: { project: string };
  children: React.ReactNode;
}) {
  return (
    <div className="w-full h-full flex flex-row">
      <Links project={params.project} />
      {children}
    </div>
  );
}
