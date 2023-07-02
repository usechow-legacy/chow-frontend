import {
  redirect,
  type ActionFunction,
  type LoaderFunction,
} from "@remix-run/node";
import { useLoaderData, useNavigate, useSearchParams } from "@remix-run/react";
import Button from "~/components/core/button";
import Input from "~/components/core/input";
import Actions from "~/constants/actions.constants";
import { getFieldType } from "~/data/fields.data";
import type { Page } from "~/interfaces/pages";
import {
  addContent,
  deleteContent,
  updateContent,
} from "~/services/content.service";
import { getModel } from "~/services/models.service";
import { getPageByPhysicalName } from "~/services/pages.service";
import { getProjectByPhysicalName } from "~/services/projects.service";
import { getAccessTokenAndPayload } from "~/utils/session.server";

type ParamsType = {
  projectSlug: string;
  slug: string;
};

type LoaderDataType = {
  url: string;
  params: ParamsType;
  page: Page;
};

export const loader: LoaderFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const project = await getProjectByPhysicalName(
    accessToken,
    params.projectSlug as string
  );
  const page = await getPageByPhysicalName({
    token: accessToken,
    project: params.projectSlug!,
    pagePhysicalName: params.slug!,
  });

  return { url: new URL(request.url).pathname, params, page };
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
          case 0:
            data[field.physical_name] = body.get(field.physical_name);
            break;
          case 1:
            data[field.physical_name] = JSON.stringify({
              message: "Not implemented yet",
            });
            break;
          case 2:
          case 3:
            data[field.physical_name] = body.get(field.physical_name);
            break;
          case 4:
          case 5:
            data[field.physical_name] = body.get(field.physical_name) as string;
            break;

          case 6:
            data[field.physical_name] = [
              Number.parseInt(body.get(field.physical_name) as string),
            ];
            break;
          case 7:
            data[field.physical_name] = Number.parseInt(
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
  const [searchParams] = useSearchParams();
  const { url, params, page } = useLoaderData<LoaderDataType>();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col w-full h-full">
      <div className="flex flex-row items-center justify-between px-8 py-6 border-b border-gray-94">
        <div className="flex flex-col space-y-3">
          <div className="flex flex-row items-baseline space-x-2">
            <h3 className="font-semibold leading-none text-black">
              {page.logical_name}
            </h3>
            <h4 className="text-sm leading-none text-gray-84">
              #{page.physical_name}
            </h4>
          </div>
          <p className="text-black text-opacity-70">{page.description}</p>
        </div>
        <div className="flex flex-row space-x-4">
          <Button
            variant="primary"
            onClick={
              () =>
                navigate(`?action=${Actions.ADD_CONTENT}&model_id=${page.id}`) // TODO: aggiornare link
            }
          >
            Aggiungi un campo
          </Button>
        </div>
      </div>

      <div className="h-full flex flex-row">
        <div className="w-full px-8 py-6 border-r border-gray-94 space-y-6">
          <h3 className="text-lg font-medium leading-6 text-gray-900">
            Content
          </h3>

          <Input
            type="text"
            value={""}
            label="Titolo"
            placeholder="Titolo"
            setValue={function (value: string): void {
              throw new Error("Function not implemented.");
            }}
          />
        </div>

        <div className="w-528 px-8 py-6 space-y-6">
          <h3 className="text-lg font-medium leading-6 text-gray-900">
            Editor
          </h3>

          <div className="flex flex-col space-y-4">
            <div className="flex flex-row">
              <div className="flex items-center justify-center w-10 h-10 border-l-2 rounded bg-gray-94 border-primary">
                {getFieldType({ type: 0 }).icon}
              </div>
              <div className="w-4" />
              <div className="flex flex-row items-center">
                <div className="flex flex-row items-baseline space-x-2">
                  <h2 className="text-black">Titolo</h2>
                  <h4 className="text-sm text-gray-84">#titolo</h4>
                </div>
              </div>
            </div>

            <div className="flex flex-row">
              <div className="flex items-center justify-center w-10 h-10 border-l-2 rounded bg-gray-94 border-primary">
                {getFieldType({ type: 1 }).icon}
              </div>
              <div className="w-4" />
              <div className="flex flex-row items-center">
                <div className="flex flex-row items-baseline space-x-2">
                  <h2 className="text-black">Contenuto</h2>
                  <h4 className="text-sm text-gray-84">#contenuto</h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
