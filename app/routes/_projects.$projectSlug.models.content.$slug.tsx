import { type ActionFunction, type LoaderFunction } from "@remix-run/node";
import { useLoaderData, useNavigate, useParams } from "@remix-run/react";
import _ from "lodash";
import { useEffect, useState } from "react";
import AddContentSheet from "../components/content/content.sheet";
import RichTextDialog from "~/components/content/richText/richTextDialog";
import Spinner from "~/components/core/spinner";
import SelectMediaDialog from "~/components/media/dialogs/selectMedia";
import { buildApiLink } from "~/constants";
import Actions from "~/constants/actions.constants";
import type { ModelType } from "~/interfaces/models/model.type";
import { addContent, deleteContent, updateContent } from "~/services/content.service";
import { getModel } from "~/services/models.service";
import { getProjectByPhysicalName } from "~/services/projects.service";
import useMediaStore from "~/store/media.store";
import { getAccessTokenAndPayload } from "~/utils/session.server";
import { ContentTable } from "~/components/content/table/ContentTable";
import { getColumns } from "~/components/content/table/Columns";
import { Heading, Muted, Paragraph } from "~/components/typography";
import { Button } from "~/components/ui/button";

type ParamsType = {
  projectSlug: string;
  slug: string;
};

type LoaderDataType = {
  content: Array<unknown>;
  model: ModelType;
  params: ParamsType;
};

export const loader: LoaderFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const project = await getProjectByPhysicalName(accessToken, params.projectSlug as string);

  const modelResponse = await fetch(buildApiLink(`/models/${params.slug}`), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      project: params.projectSlug as string,
    },
  });
  const model = await modelResponse.json();

  const contentResponse = await fetch(buildApiLink(`/content/${model.physical_name}`), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "x-api-key": project.apiKey!,
      model: model.physical_name as string,
    },
  });
  const content = await contentResponse.json();

  return { model, content: content.data, params };
};

export const action: ActionFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const project = await getProjectByPhysicalName(accessToken, params.projectSlug as string);

  const body = await request.formData();
  const action = body.get("action") as Actions;

  switch (action) {
    case Actions.ADD_CONTENT:
    case Actions.EDIT_CONTENT: {
      const modelResponse = await getModel({
        token: accessToken,
        project: params.projectSlug!,
        model: params.slug!,
      });

      if (!modelResponse.success) {
        throw new Error("Error during model fetching");
      }

      if (action === Actions.ADD_CONTENT) {
        return addContent({
          apiKey: project.apiKey!,
          model: modelResponse.data,
          body,
        });
      } else {
        return updateContent({
          apiKey: project.apiKey!,
          model: modelResponse.data,
          id: Number.parseInt(body.get("id") as string),
          body,
        });
      }
    }

    case Actions.DELETE_CONTENT: {
      const modelResponse = await getModel({
        token: accessToken,
        project: params.projectSlug!,
        model: params.slug!,
      });

      if (!modelResponse.success) {
        throw new Error("Error during model fetching");
      }
      const modelId = modelResponse.data.id;
      const rowId = Number.parseInt(body.get("id") as string);
      await deleteContent({
        apiKey: project.apiKey!,
        model: modelId,
        id: rowId,
      });
    }
  }

  return {};
};

export default function ContentEditor() {
  const { model, content } = useLoaderData<LoaderDataType>();
  const [isLoading, setIsLoading] = useState(true);
  const { files } = useMediaStore((state) => state);
  const params = useParams();

  const navigate = useNavigate();

  useEffect(() => {
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center w-full">
        <Spinner variant="secondary" />
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full h-full">
      <div className="flex flex-row items-center justify-between px-8 py-6 border-b border-muted">
        <div className="flex flex-col">
          <div className="flex flex-row items-baseline space-x-2">
            <Heading>{model.logical_name}</Heading>
            <Muted>#{model.physical_name}</Muted>
          </div>
          <Paragraph>{model.description}</Paragraph>
        </div>
        <div className="flex flex-row space-x-4">
          <Button
            variant="secondary"
            onClick={() => navigate(`/${params.projectSlug}/models/editor/${model.physical_name}`)}
          >
            Edit
          </Button>
        </div>
      </div>

      <div className="px-8 pb-8">
        <ContentTable
          columns={getColumns(model)}
          data={content && _.isArray(content) ? content?.map((row) => row) : []}
        />
      </div>

      <AddContentSheet model={model}>
        <RichTextDialog />
        <SelectMediaDialog files={files} />
      </AddContentSheet>
    </div>
  );
}
