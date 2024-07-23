import PlanEntity, { Plan, PlanRaw } from "@/lib/entities/plan.entity";
import ProjectEntity, {
  ProjectRaw,
  Project,
} from "@/lib/entities/project.entity";
import { Errors } from "@/lib/enums/errors.enum";
import { getSession } from "@/lib/session";
import { ServiceResponse } from "@/lib/types/service-response.type";

export const getProjects: () => Promise<
  ServiceResponse<Array<Project>>
> = async () => {
  const session = await getSession();

  if (!session) {
    throw new Error("User not authenticated");
  }
  try {
    const response = await fetch("http://localhost:8080/v1/projects", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
    });

    const body = (await response.json()) as Array<ProjectRaw>;

    return {
      success: true,
      data: body.map(ProjectEntity.fromJson),
    };
  } catch (error) {
    return { success: false, message: Errors.SERVER_ERROR };
  }
};

export const getPlans: () => Promise<
  ServiceResponse<Array<Plan>>
> = async () => {
  const session = await getSession();

  if (!session) {
    throw new Error("User not authenticated");
  }
  try {
    const response = await fetch("http://localhost:8080/v1/payments/plans", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
    });

    const body = (await response.json()) as Array<PlanRaw>;

    return {
      success: true,
      data: body.map(PlanEntity.fromJson),
    };
  } catch (error) {
    return { success: false, message: Errors.SERVER_ERROR };
  }
};
