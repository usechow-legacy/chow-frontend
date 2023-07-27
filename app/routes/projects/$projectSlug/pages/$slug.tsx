import {
  json,
  type ActionFunction,
  type LoaderFunction,
} from "@remix-run/node";
import { useLoaderData, useNavigate, useSearchParams } from "@remix-run/react";
import Button from "~/components/core/button";
import Input from "~/components/core/input";
import FieldDialog from "~/components/models/editor/dialogs/field/field.dialog";
import SelectFieldTypeDialog from "~/components/models/editor/dialogs/field/selectFieldType";
import Actions from "~/constants/actions.constants";
import { getFieldType } from "~/data/fields.data";
import { ModelType } from "~/interfaces/models/model.type";
import type { Page } from "~/interfaces/pages";
import { getModels } from "~/services/models.service";
// import { getModel } from "~/services/models.service";
import {
  addFieldToPage,
  getPageByPhysicalName,
} from "~/services/pages.service";
// import { getProjectByPhysicalName } from "~/services/projects.service";
import { getAccessTokenAndPayload } from "~/utils/session.server";

type ParamsType = {
  projectSlug: string;
  slug: string;
};

type LoaderDataType = {
  url: string;
  params: ParamsType;
  page: Page;
  models: Array<ModelType>;
};

export const loader: LoaderFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  // const project = await getProjectByPhysicalName(
  //   accessToken,
  //   params.projectSlug as string
  // );
  const models = await getModels({
    token: accessToken,
    project: params.projectSlug!,
  });

  const page = await getPageByPhysicalName({
    token: accessToken,
    project: params.projectSlug!,
    pagePhysicalName: params.slug!,
  });

  return json<LoaderDataType>({
    url: new URL(request.url).pathname,
    params: { projectSlug: params.projectSlug!, slug: params.slug! },
    page,
    models,
  });
};

export const action: ActionFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  // const project = await getProjectByPhysicalName(
  //   accessToken,
  //   params.projectSlug as string
  // );

  const body = await request.formData();
  const action = body.get("action") as Actions;

  switch (action) {
    case Actions.ADD_FIELD: {
      const logicalName = body.get("logical_name") as string;
      const physicalName = body.get("physical_name") as string;
      const description = body.get("description") as string;
      const type = body.get("type") as string;

      await addFieldToPage({
        token: accessToken,
        project: params.projectSlug!,
        physicalName: physicalName,
        logicalName: logicalName,
        description: description,
        typeId: type,
        multipleValues: false,
        required: false,
        pageId: 1,
      });
    }
  }

  return {};
};

export default function ContentEditor() {
  const [searchParams] = useSearchParams();
  const { url, page, models } = useLoaderData<LoaderDataType>();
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
            onClick={() =>
              navigate(
                `?action=${Actions.SELECT_FIELD_TYPE}&page_id=${page.id}`
              )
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

      {searchParams.get("action") === Actions.SELECT_FIELD_TYPE && (
        <SelectFieldTypeDialog url={url} />
      )}

      {searchParams.get("action") === Actions.ADD_FIELD && (
        <FieldDialog
          url={url}
          title="Aggiungi un nuovo campo"
          action={Actions.ADD_FIELD}
          models={models}
        />
      )}
    </div>
  );
}
