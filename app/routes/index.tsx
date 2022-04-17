import type { ActionFunction, LoaderFunction } from "@remix-run/node";
import { Form, useLoaderData } from "@remix-run/react";
import { useState } from "react";
import { v1 } from "uuid";
import Field from "~/components/models/field";
import type { IModel } from "~/interfaces";
import { FIELD_TYPE } from "~/interfaces";

// 1. Nome dello schema
// 2. Lista di campi aggiunti
// 3. Pulsante per aggiungere nuovo campo

const model: IModel = {
  name: "Model Name",
  fields: [],
};

export const loader: LoaderFunction = () => {
  return model;
};

export const action: ActionFunction = async ({ request }) => {
  const formData = await request.formData();

  model.fields.push({
    id: v1(),
    name: formData.get("fieldName")!.toString(),
    type: FIELD_TYPE.STRING,
  });
  return model;
};

export default function Index() {
  const modelSchema = useLoaderData<IModel>();
  console.log(model);

  // const handleSubmit = (data: any) => {
  //   console.log(data.target);
  //   setModel({
  //     ...model,
  //     fields: [
  //       ...model.fields,
  //       {
  //         id: v1(),
  //         name: "Field Name",
  //         type: FIELD_TYPE.STRING,
  //       },
  //     ],
  //   });
  // };

  return (
    <div className="w-full h-screen flex flex-row">
      <div className="w-full bg-yellow-50">
        <Form method="post">
          <input type="text" name="fieldName" id="fieldName" />
          <button
            type="submit"
            className="bg-black text-white py-2 px-6 rounded-lg"
            // onClick={handleSubmit}
          >
            Aggiungi Campo
          </button>
        </Form>
      </div>
      <div className="w-full bg-red-50">
        {modelSchema.fields.map((field) => (
          <Field key={field.id} field={field} />
        ))}
      </div>
      <div className="w-full bg-blue-50">
        <pre>{JSON.stringify(model, null, 2)}</pre>
      </div>
    </div>
  );
}
