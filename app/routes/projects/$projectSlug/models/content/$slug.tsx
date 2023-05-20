import type { ActionFunction, LoaderFunction } from "@remix-run/node";
import { useLoaderData, useNavigate, useSearchParams } from "@remix-run/react";
import { createColumnHelper } from "@tanstack/react-table";
import { useMemo } from "react";
import ContentSheet from "~/components/content/content.sheet";
import Table from "~/components/content/table";
import Button from "~/components/core/button";
import { buildApiLink } from "~/constants";
import Actions from "~/constants/actions.constants";
import type { FieldType } from "~/interfaces/models/field.type";
import type { ModelType } from "~/interfaces/models/model.type";
import { getRelationData } from "~/services/content.service";
import { getProjectByPhysicalName } from "~/services/projects.service";
import { getAccessTokenAndPayload } from "~/utils/session.server";

type ParamsType = {
  projectSlug: string;
  slug: string;
};

type LoaderDataType = {
  url: string;
  content: Array<any>;
  model: ModelType;
  params: ParamsType;
};

export const loader: LoaderFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const project = await getProjectByPhysicalName(
    accessToken,
    params.projectSlug as string
  );

  const modelResponse = await fetch(buildApiLink(`/models/${params.slug}`), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      project: params.projectSlug as string,
    },
  });
  const model = await modelResponse.json();

  const relationFields = model.fields.filter(
    (field: FieldType) => field.type === 7
  );

  console.log({ relationFields });
  const relationData = await getRelationData({
    apiKey: project.apiKey!,
    field: relationFields[0],
  });
  console.log({ relationData });

  const contentResponse = await fetch(buildApiLink(`/content`), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "x-api-key": project.apiKey!,
      model: model.id as string,
    },
  });
  const content = await contentResponse.json();

  console.log({ fields: model.fields });

  return { url: new URL(request.url).pathname, model, content, params };
};

export const action: ActionFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const body = await request.formData();
  const action = body.get("action") as Actions;
  console.log({ action });

  return {};
};

export default function ContentEditor() {
  const [searchParams] = useSearchParams();
  const { url, model, content, params } = useLoaderData<LoaderDataType>();
  const navigate = useNavigate();

  const columnHelper = createColumnHelper();
  const columns = useMemo(
    () => [
      columnHelper.accessor("checkbox" as any, {
        header: () => null,
        cell: (value) => <>{value}</>,
      }),
      ...(model.fields?.map((field) => ({
        accessorKey: field.physical_name,
        header: () => field.logical_name,
      })) || []),
      columnHelper.accessor("actions" as any, {
        header: () => null,
        cell: (value) => <>{value}</>,
      }),
    ],
    [model.fields]
  );

  return (
    <div className="flex flex-col w-full h-full">
      <div className="flex flex-row items-center justify-between px-8 py-6 border-b border-gray-94">
        <div className="flex flex-col space-y-3">
          <div className="flex flex-row items-baseline space-x-2">
            <h3 className="font-semibold leading-none text-black">
              {model.logical_name}
            </h3>
            <h4 className="text-sm leading-none text-gray-84">
              #{model.physical_name}
            </h4>
          </div>
          <p className="text-black text-opacity-70">{model.description}</p>
        </div>
        <div className="flex flex-row space-x-4">
          <Button
            variant="secondary"
            onClick={() =>
              navigate(`/projects/${params.projectSlug}/editor/${params.slug}`)
            }
          >
            Modifica
          </Button>
          <Button
            variant="primary"
            onClick={() =>
              navigate(`?action=${Actions.ADD_CONTENT}&model_id=${model.id}`)
            }
          >
            Aggiungi una riga
          </Button>
        </div>
      </div>

      <Table columns={columns} data={content.map((row) => row) || []} />

      {searchParams.get("action") === Actions.ADD_CONTENT && (
        <ContentSheet action={Actions.ADD_CONTENT} model={model} url={url} />
      )}

      {searchParams.get("action") === Actions.EDIT_CONTENT && (
        <ContentSheet
          action={Actions.EDIT_CONTENT}
          model={model}
          url={url}
          row={content.find(
            (row) =>
              Number.parseInt(searchParams.get("id") as string) === row.id
          )}
        />
      )}
    </div>
  );
}
