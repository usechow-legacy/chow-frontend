import {
  redirect,
  type ActionFunction,
  type LoaderFunction,
} from "@remix-run/node";
import { Form, useLoaderData } from "@remix-run/react";
import { createColumnHelper } from "@tanstack/react-table";
import { useEffect, useMemo, useState } from "react";
import FieldSwitch from "~/components/content/fieldSwitch";
import Table from "~/components/content/table";
import Button from "~/components/core/button";
import {
  SideSheet,
  SideSheetBody,
  SideSheetContent,
  SideSheetHeading,
} from "~/components/core/side-sheet";
import Spinner from "~/components/core/spinner";
import { buildApiLink } from "~/constants";
import Actions from "~/constants/actions.constants";
import { FieldTypes } from "~/data/fields.data";
import type { ModelType } from "~/interfaces/models/model.type";
import {
  addContent,
  deleteContent,
  updateContent,
} from "~/services/content.service";
import { getModel } from "~/services/models.service";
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

  const contentResponse = await fetch(buildApiLink(`/content`), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "x-api-key": project.apiKey!,
      model: model.id as string,
    },
  });
  const content = await contentResponse.json();

  return { url: new URL(request.url).pathname, model, content, params };
};

export const action: ActionFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const project = await getProjectByPhysicalName(
    accessToken,
    params.projectSlug as string
  );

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
      const fields = modelResponse.data.fields?.map((field) => field) || [];

      let data: { [key: string]: unknown } = {};
      fields.forEach((field) => {
        switch (field.type) {
          case FieldTypes.TEXT:
            data[field.physical_name] = body.get(field.physical_name);
            break;

          case FieldTypes.FORMATTED_TEXT:
            data[field.physical_name] = body.get(field.physical_name);
            break;

          case FieldTypes.EMAIL:
          case FieldTypes.HIDDEN_TEXT:
            data[field.physical_name] = body.get(field.physical_name);
            break;

          case FieldTypes.NUMBER:
            data[field.physical_name] = Number.parseInt(
              body.get(field.physical_name) as string
            );
            break;

          case FieldTypes.DATE:
            data[field.physical_name] = body.get(field.physical_name) as string;
            break;

          case FieldTypes.MEDIA:
            data[field.physical_name] = [
              Number.parseInt(body.get(field.physical_name) as string),
            ];
            break;

          case FieldTypes.RELATION:
            data[field.physical_name] = Number.parseInt(
              body.get(field.physical_name) as string
            );
            break;

          case FieldTypes.DECIMAL_NUMBER:
            data[field.physical_name] = Number.parseFloat(
              body.get(field.physical_name) as string
            );
            break;

          case FieldTypes.BOOLEAN:
            data[field.physical_name] = Boolean(
              body.get(field.physical_name) as string
            );
            break;
        }
      });

      if (action === Actions.ADD_CONTENT) {
        addContent({
          apiKey: project.apiKey!,
          model: modelResponse.data.id,
          data,
        });
      } else {
        updateContent({
          apiKey: project.apiKey!,
          model: modelResponse.data.id,
          id: Number.parseInt(body.get("id") as string),
          data,
        });
      }

      return redirect(new URL(request.url).pathname);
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
  const { url, model, content } = useLoaderData<LoaderDataType>();

  const [isLoading, setIsLoading] = useState(true);
  const [contentSheetState, setContentSheetState] = useState<{
    isOpen: boolean;
    action: Actions.ADD_CONTENT | Actions.EDIT_CONTENT;
    values: { [key: string]: unknown };
  }>({
    isOpen: false,
    action: Actions.ADD_CONTENT,
    values: {},
  });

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
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [model.fields]
  );

  useEffect(() => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    console.log(contentSheetState.values);
  }, [contentSheetState.values]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center w-full">
        <Spinner variant="secondary" />
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full h-full">
      <SideSheet
        isOpen={contentSheetState.isOpen}
        setIsOpen={(value) =>
          setContentSheetState({ ...contentSheetState, isOpen: value })
        }
      >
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
              variant="primary"
              onClick={() =>
                setContentSheetState({
                  ...contentSheetState,
                  isOpen: true,
                  action: Actions.ADD_CONTENT,
                })
              }
            >
              Aggiungi una riga
            </Button>
          </div>
        </div>

        <Table
          columns={columns}
          data={content.map((row) => row) || []}
          model={model}
        />

        <SideSheetContent>
          <SideSheetHeading />
          <SideSheetBody>
            <Form
              method="POST"
              className="flex flex-col justify-between flex-1"
            >
              <input
                type="hidden"
                name="action"
                value={contentSheetState.action}
              />
              {/* {row && ( // TODO: reimplement this
                <input type="hidden" name="id" value={row.id as string} />
              )} */}
              <div className="grid grid-cols-2 gap-x-4 gap-y-4 w-528">
                {model?.fields?.map((field) => (
                  <FieldSwitch
                    key={field.id}
                    field={field}
                    values={contentSheetState.values}
                    setValues={(values) =>
                      setContentSheetState({
                        ...contentSheetState,
                        values: { ...values },
                      })
                    }
                    url={url}
                    relation={field.relation}
                  />
                ))}
              </div>

              <div className="flex flex-row space-x-4">
                <Button className="w-full" variant="secondary">
                  Annulla
                </Button>
                <Button className="w-full" type="submit">
                  Salva
                </Button>
              </div>
            </Form>
          </SideSheetBody>
        </SideSheetContent>

        {/* {searchParams.get("action") === Actions.ADD_CONTENT && (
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
      )} */}
      </SideSheet>
    </div>
  );
}
