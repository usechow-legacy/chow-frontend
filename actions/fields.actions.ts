"use server";

import ModelEntity from "@/lib/entities/model.entity";
import { FieldType } from "@/lib/enums/field-type.enum";
import { RelationType } from "@/lib/enums/relation-type.enum";
import { getSession } from "@/lib/session";
import { MutationResponse } from "@/lib/types/mutation-response.type";
import { getApiUrl } from "@/lib/utils";

export async function addField({
  project,
  model,
  type,
  logicalName,
  physicalName,
  description,
  placeholder,
  isDecimal,
  isMultiple,
  destinationModel,
  displayField,
  relationType,
}: {
  project: string;
  model: string;
  type: FieldType;
  logicalName: string;
  physicalName: string;
  description: string;
  placeholder?: string | null;
  isDecimal?: boolean;
  isMultiple?: boolean;
  destinationModel?: string | null;
  displayField?: string | null;
  relationType?: RelationType | null;
}): Promise<MutationResponse<"root">> {
  try {
    const session = await getSession();
    if (!session) {
      throw new Error("User not authenticated");
    }

    const modelResponse = await fetch(getApiUrl(`/models/${model}`), {
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        project,
      },
    });

    if (!modelResponse.ok) {
      throw new Error("Failed to fetch model");
    }

    const modelBody = ModelEntity.fromJson(await modelResponse.json());

    const response = await fetch(getApiUrl("/models/fields"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.accessToken}`,
        project,
      },
      body: JSON.stringify({
        model_id: modelBody.id,
        type_id: isDecimal ? FieldType.DECIMAL_NUMBER : type,
        logical_name: logicalName,
        physical_name: physicalName,
        description,
        placeholder,
        required: true,
        multiple_values: isMultiple,
        destination_model: destinationModel,
        display_field: displayField,
        relation_type: relationType,
      }),
    });

    const body = await response.json();

    if (!response.ok) {
      console.log(body);
      throw new Error("Failed to add field");
    }

    return { success: true };
  } catch (error) {
    return { success: false, errors: [{ field: "root", message: "An error has occured, please try again" }] };
  }
}

export async function deleteField(project: string, model: string, field: string): Promise<MutationResponse<"root">> {
  try {
    const session = await getSession();
    if (!session) {
      throw new Error();
    }

    const response = await fetch(getApiUrl(`/models/${model}/fields/${field}`), {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.accessToken}`,
        project,
      },
    });

    const body = await response.json();

    if (!response.ok) {
      console.log(body);
      throw new Error("Failed to delete field");
    }

    return { success: true };
  } catch (error) {
    return { success: false, errors: [{ field: "root", message: "An error has occured, please try again" }] };
  }
}
