import Links from "./components/links";

export default function Layout({ params, children }: { params: { project: string }; children: React.ReactNode }) {
  return (
    <div className="flex flex-row w-full h-full overflow-hidden no-scrollbar">
      <Links project={params.project} />
      {children}
    </div>
  );
}
