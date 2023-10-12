import {
  json,
  type ActionFunction,
  type LoaderFunction,
  redirect,
} from "@remix-run/node";
import { useLoaderData, useNavigate, useSearchParams } from "@remix-run/react";
import { SetStateAction } from "react";
import Button from "~/components/core/button";
import FileInput from "~/components/core/fileinput";
import Input from "~/components/core/input";
import Wysiwyg from "~/components/core/wysiwyg";
import FieldDialog from "~/components/models/editor/dialogs/field/field.dialog";
import SelectFieldTypeDialog from "~/components/models/editor/dialogs/field/selectFieldType";
import Actions from "~/constants/actions.constants";
import type { ModelType } from "~/interfaces/models/model.type";
import type { Page } from "~/interfaces/pages";
import { getModels } from "~/services/models.service";
import {
  addFieldToPage,
  getPageByPhysicalName,
} from "~/services/pages.service";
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
  models: Array<ModelType>;
};

export const loader: LoaderFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const project = await getProjectByPhysicalName(
    accessToken,
    params.projectSlug as string
  );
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
  const project = await getProjectByPhysicalName(
    accessToken,
    params.projectSlug as string
  );

  const body = await request.formData();
  const action = body.get("action") as Actions;

  switch (action) {
    case Actions.ADD_FIELD: {
      const logicalName = body.get("logical_name") as string;
      const physicalName = body.get("physical_name") as string;
      const description = body.get("description") as string;
      const type = body.get("field_type") as string;
      const relationModelId = Number.parseInt(
        body.get("relation_model_id") as string
      );
      const relationType = body.get("relation_type") as string;
      const relationLabelFieldId = Number.parseInt(
        body.get("relation_label_field_id") as string
      );

      const response = await addFieldToPage({
        token: accessToken,
        project: params.projectSlug!,
        physicalName: physicalName,
        logicalName: logicalName,
        description: description,
        fieldType: Number.parseInt(type!),
        multipleValues: false,
        required: false,
        pageId: 1,
        relationLabelFieldId,
        relationModelId,
        relationType,
      });

      return redirect(`/${params.projectSlug}/pages/${params.slug}`);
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
            onClick={() => {
              searchParams.append(Actions.EDIT_PAGE, "1");
              navigate(`?${searchParams.toString()}`);
            }}
          >
            Modifica
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 p-8 gap-8">
        <Input
          label="Titolo"
          placeholder="Titolo della pagina"
          type="text"
          value=""
          setValue={function (value: string): void {
            throw new Error("Function not implemented.");
          }}
        />

        <Input
          label="Sottotitolo"
          placeholder="Sottotitolo della pagina"
          type="text"
          value=""
          setValue={function (value: string): void {
            throw new Error("Function not implemented.");
          }}
        />

        <FileInput label="Cover" url={""} name={""} />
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
