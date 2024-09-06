import { getContent } from "@/actions/content.actions";
import ContentTable from "./components/content-table";

export default async function Page({
  params,
  searchParams: { page = "0", limit = "20" },
}: {
  params: { project: string; model: string };
  searchParams: { page: string; limit: string };
}) {
  const content = await getContent(params.project, params.model, parseInt(page) || 0, parseInt(limit) || 20);

  return <ContentTable content={content.data || []} />;
}
