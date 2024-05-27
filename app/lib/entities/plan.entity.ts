export type Plan = {
  id: number;
  name: string;
  product: string;
  requests: number;
  storage: number;
  seats: number;
  roles: number;
  emails: number;
  active: boolean;
  overages: boolean;
};

export type PlanRaw = {
  id: number;
  name: string;
  stripe_id: string;
  requests: number;
  storage: number;
  seats: number;
  roles: number;
  transactional_emails: number;
  active: boolean;
  overages: boolean;
};

export class PlanEntity {
  readonly id: number;
  readonly name: string;
  readonly product: string;
  readonly requests: number;
  readonly storage: number;
  readonly seats: number;
  readonly roles: number;
  readonly emails: number;
  readonly active: boolean;
  readonly overages: boolean;

  constructor(plan: Plan) {
    this.id = plan.id;
    this.name = plan.name;
    this.product = plan.product;
    this.requests = plan.requests;
    this.storage = plan.storage;
    this.seats = plan.seats;
    this.roles = plan.roles;
    this.emails = plan.emails;
    this.active = plan.active;
    this.overages = plan.overages;
  }

  static fromJson(data: PlanRaw): Plan {
    return {
      id: data.id,
      name: data.name,
      product: data.stripe_id,
      requests: data.requests,
      storage: data.storage,
      seats: data.seats,
      roles: data.roles,
      emails: data.transactional_emails,
      active: data.active,
      overages: data.overages,
    };
  }

  static toJson(data: Plan): PlanRaw {
    return {
      id: data.id,
      name: data.name,
      stripe_id: data.product,
      requests: data.requests,
      storage: data.storage,
      seats: data.seats,
      roles: data.roles,
      transactional_emails: data.emails,
      active: data.active,
      overages: data.overages,
    };
  }
}
