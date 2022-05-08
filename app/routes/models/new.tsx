import { redirect } from "@remix-run/node";
import _ from "lodash";
import slugify from "slugify";
import type { CreateModelDto, CreateModelResponseDto } from "~/dto/model";

/**
 * This action handles the model creation request.
 * '/models/new
 *
 * The formdata object contains:
 * 	- name, logic name of the model
 * 	- description, description of the model
 *
 * This actions should:
 * 	- validate data
 * 	- create a new model
 * 	- redirect to '/models/{physicName}'
 *
 * @param request The request
 * @returns Redirects to the newly craeted model
 */
export async function action({ request }: { request: Request }) {
  const body = await request.formData();
  const name = body.get("name");
  const description = body.get("description");

  if (_.isNull(name) || _.isNull(description)) {
    return redirect("/models");
  }

  const data: CreateModelDto = {
    logic_name: name.toString(),
    physic_name: slugify(name.toString(), {
      replacement: "_",
      remove: undefined,
      lower: true,
      strict: true,
      locale: "vi",
      trim: true,
    }),
    description: description.toString(),
    fields: [],
  };

  const response = await fetch("http://api.sonomandeep.com/v1/model", {
    method: "POST",
    body: JSON.stringify(data),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  });

  const responseData: CreateModelResponseDto = await response.json();
  console.log({ responseData });

  return redirect(`/models/${responseData.id}`);
}
