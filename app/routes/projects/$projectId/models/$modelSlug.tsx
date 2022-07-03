import type { ActionFunction, LoaderFunction } from "@remix-run/node";
import { useActionData, useLoaderData } from "@remix-run/react";
import {
  createTable,
  getCoreRowModel,
  useTableInstance,
} from "@tanstack/react-table";
import dayjs from "dayjs";
import { AddSquare, Filter, Setting } from "iconsax-react";
import { isEqual } from "lodash";
import { useState } from "react";
import ModelModal from "~/components/models/modelModal";
import { buildApiLink } from "~/constants";
import type { FieldType } from "~/interfaces/models/fieldType";
import type { ModelType } from "~/interfaces/models/model";
import type { ModelFieldType } from "~/interfaces/models/modelField";
import { requireUserTokenAndPayload } from "~/utils/session.server";
import { validateLogicalName } from "~/utils/validation";

type ActionData = {
  success: boolean;
  formError?: string;
  fieldErrors?: { logicalname?: string; physicalName?: string };
  formFields?: { logicalName?: string; physicalname?: string };
};

export const loader: LoaderFunction = async ({ request, params }) => {
  const { token } = await requireUserTokenAndPayload(request);

  const modelResponse = await fetch(
    buildApiLink(`/models/${params.projectId}/${params.modelSlug}`),
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const fieldTypesResponse = await fetch(
    buildApiLink(`/models/${params.projectId}/fields`),
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const model: ModelType = await modelResponse.json();
  const fieldTypes = await fieldTypesResponse.json();

  return { model, fieldTypes };
};

export const action: ActionFunction = async ({ request, params }) => {
  const { token } = await requireUserTokenAndPayload(request);

  const body = await request.formData();
  const logicalName = body.get("logicalName") as string;
  const physicalName = body.get("physicalName") as string;
  const typeId = Number.parseInt(body.get("type_id") as string);
  const state = body.get("state") as string;

  const fieldErrors = {
    logicalName: validateLogicalName(logicalName),
  };

  if (Object.values(fieldErrors).some(Boolean)) {
    return {
      success: false,
      fieldErrors,
      fields: { logicalName, physicalName, typeId },
    };
  }

  const addModelresponse = await fetch(
    buildApiLink(`/models/${params.projectId}/${params.modelSlug}/fields`),
    {
      method: "POST",
      body: JSON.stringify({
        logical_name: logicalName,
        physical_name: physicalName,
        type_id: typeId,
      }),
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (isEqual(addModelresponse.status, 404)) {
    return {
      success: false,
      formError: "Modello non trovato.",
    };
  }

  if (isEqual(addModelresponse.status, 409)) {
    return {
      success: false,
      formError: "Un campo con questo nome già esiste.",
    };
  }

  return { success: true };
};

const table = createTable().setRowType<ModelFieldType>();
const columns = [
  table.createDataColumn((row: any) => row.logical_name, {
    id: "logical_name",
    cell: (info) => info.getValue(),
    header: () => <span>Nome logico</span>,
    footer: (props) => props.column.id,
  }),
  table.createDataColumn((row: any) => row.physical_name, {
    id: "physical_name",
    cell: (info) => info.getValue(),
    header: () => <span>Nome fisico</span>,
    footer: (props) => props.column.id,
  }),
  table.createDataColumn((row: any) => row.type_id, {
    id: "type_id",
    cell: (info) => info.getValue(),
    header: () => <span>Tipo</span>,
    footer: (props) => props.column.id,
  }),
  table.createDataColumn((row: any) => row.updated_at, {
    id: "updated_at",
    cell: (info) => info.getValue(),
    header: () => <span>Data aggiornamento</span>,
    footer: (props) => props.column.id,
  }),
  table.createDataColumn((row: any) => row.created_at, {
    id: "created_at",
    cell: (info) => info.getValue(),
    header: () => <span>Data creazione</span>,
    footer: (props) => props.column.id,
  }),
];

export default function ModelPage() {
  const { model, fieldTypes } = useLoaderData();
  const actionData = useActionData<ActionData>();
  const [isOpen, setIsOpen] = useState<boolean>(!model);

  const data = model.fields;

  const instance = useTableInstance(table, {
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
  });

  const [selectedField, setSelectedField] = useState<ModelFieldType>();

  function openModal(field: ModelFieldType | undefined) {
    setSelectedField(field);
    setIsOpen(true);
  }

  console.log({ model, fields: model.fields });

  return (
    <div className="w-full h-full bg-white">
      <div className="w-full px-4 py-4 space-y-2 bg-white">
        <div className="flex flex-row items-center justify-between w-full">
          <h1 className="text-2xl font-medium">
            {model.logical_name}
            <span className="text-xl text-neutral-400">
              #{model.physical_name}
            </span>
          </h1>
          <div className="flex flex-row space-x-6">
            <Filter />
            <Setting />
            <button onClick={() => openModal(undefined)}>
              <AddSquare />
            </button>
          </div>
        </div>
        <p>{model.description}</p>
      </div>
      <table className="w-full">
        <thead className="border-b">
          {instance.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  colSpan={header.colSpan}
                  className="text-left"
                >
                  <p className="px-4 py-2 text-sm font-normal">
                    {header.isPlaceholder ? null : header.renderHeader()}
                  </p>
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {instance.getRowModel().rows.map((row) => (
            <tr
              key={row.id}
              onClick={() => openModal(row.original)}
              className="cursor-pointer hover:bg-neutral-50"
            >
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="py-4">
                  {getCell(cell, fieldTypes)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="relative">
        <ModelModal
          field={selectedField}
          fieldTypes={fieldTypes.map((type: FieldType) => ({
            id: type.id,
            name: type.logicalName,
          }))}
          isOpen={isOpen}
          setIsOpen={setIsOpen}
        />
      </div>
    </div>
  );
}

const getCell = (
  cell: any,
  types: { id: number; logicalName: string; physicalName: string }[]
) => {
  const key = cell.column.id;
  const value = cell.getValue();
  console.log({ key, value });

  if (isEqual(key, "created_at") || isEqual(key, "updated_at")) {
    return (
      <p className="px-4 text-sm text-black text-opacity-70">
        {dayjs(value).format("MMM DD, YYYY")}
      </p>
    );
  }

  if (isEqual(key, "type_id")) {
    return (
      <div className="inline-block px-4">
        <p className="px-2 py-1 text-sm text-black rounded-sm text-opacity-70 bg-neutral-100">
          {types[value].logicalName}
        </p>
      </div>
    );
  }

  return (
    <p className="px-4 text-sm text-black text-opacity-70">
      {cell.renderCell()}
    </p>
  );
};
