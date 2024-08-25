import { getContent } from "@/actions/content.actions";
import { getModelByPhysicalName, getModels } from "@/actions/models.actions";
import { getSections } from "@/actions/sections.actions";
import { ContentPage } from "./components/content-page";
import { getMedia } from "@/actions/media.actions";

export default async function Page({ params: { project, model } }: { params: { project: string; model: string } }) {
  const sections = await getSections(project);
  const body = await getModelByPhysicalName(project, model);
  const models = await getModels(project);
  const media = await getMedia(project);
  const content = await getContent(project, model);

  if (!sections || !sections.success || !sections.data) {
    throw new Error("Failed to fetch sections data, add error handlers here");
  }

  if (!body || !body.success || !body.data) {
    throw new Error("Failed to fetch model data, add error handlers here");
  }

  if (!content || !content.success || !content.data) {
    throw new Error("Failed to fetch content data, add error handlers here");
  }

  if (!models || !models.success || !models.data) {
    throw new Error("Failed to fetch models data, add error handlers here");
  }

  if (!media || !media.success || !media.data) {
    throw new Error("Failed to fetch media data, add error handlers here");
  }

  return (
    <ContentPage
      projectPhysicalName={project}
      model={body.data}
      content={content.data}
      models={models.data}
      media={media.data}
    />
  );
}
