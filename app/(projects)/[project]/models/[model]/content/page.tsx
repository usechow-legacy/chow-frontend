import { getContent } from "@/actions/content.actions";
import ContentTable from "./components/content-table";

export default async function Page({
  params,
  searchParams: { page = "1" },
}: {
  params: { project: string; model: string };
  searchParams: { page: string };
}) {
  const content = await getContent(params.project, params.model, parseInt(page));

  return <ContentTable content={content.data || []} />;
}
