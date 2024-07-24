import ModelTabs from "@/app/(projects)/[project]/models/components/tabs";

export default function Sidebar() {
  return (
    <div className="pt-4 px-4 border-r border-muted flex flex-col space-y-2">
      <h2 className="font-medium">Models</h2>

      <ModelTabs />

      <div>sections</div>
    </div>
  );
}
