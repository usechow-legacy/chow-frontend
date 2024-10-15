import { FieldType } from "../enums/field-type.enum";
import { RelationType } from "../enums/relation-type.enum";

export type FieldRaw = {
  id: number;
  logical_name: string;
  physical_name: string;
  description: string;
  type: number;
  model_id: number;
  required: boolean;
  multiple_values: boolean;
  placeholder: string | null;
  relation?: {
    id: number;
    physical_name: string;
    display_field: string;
    relation_type: string;
    destination_model: string;
    relation_table: string;
  };
  source_field: string;
  created_at: string;
  updated_at: string;
};

export type Field = {
  id: number;
  logicalName: string;
  physicalName: string;
  description: string;
  type: FieldType;
  modelId: number;
  required: boolean;
  multipleValues: boolean;
  placeholder: string | null;
  relation?: {
    id: number;
    physicalName: string;
    displayField: string;
    relationType: RelationType;
    destinationModel: string;
    relationTable: string;
  };
  sourceField: string;
  createdAt: Date;
  updatedAt: Date;
};

export default class FieldEntity {
  readonly id: number;
  readonly logicalName: string;
  readonly physicalName: string;
  readonly description: string;
  readonly type: FieldType;
  readonly modelId: number;
  readonly required: boolean;
  readonly multipleValues: boolean;
  readonly placeholder: string | null;
  readonly relation?: {
    id: number;
    physicalName: string;
    displayField: string;
    relationType: RelationType;
    destinationModel: string;
    relationTable: string;
  };
  readonly sourceField: string;
  readonly createdAt: Date;
  readonly updatedAt: Date;

  constructor(entity: FieldEntity) {
    this.id = entity.id;
    this.logicalName = entity.logicalName;
    this.physicalName = entity.physicalName;
    this.description = entity.description;
    this.type = entity.type;
    this.modelId = entity.modelId;
    this.required = entity.required;
    this.multipleValues = entity.multipleValues;
    this.placeholder = entity.placeholder;
    this.relation = entity.relation;
    this.sourceField = entity.sourceField;
    this.createdAt = new Date(entity.createdAt);
    this.updatedAt = new Date(entity.updatedAt);
  }

  static fromJson(entity: FieldRaw): Field {
    return {
      id: entity.id,
      logicalName: entity.logical_name,
      physicalName: entity.physical_name,
      description: entity.description,
      type: entity.type as FieldType,
      modelId: entity.model_id,
      required: entity.required,
      multipleValues: entity.multiple_values,
      placeholder: entity.placeholder,
      relation: entity.relation
        ? {
            id: entity.relation.id,
            physicalName: entity.relation.physical_name,
            displayField: entity.relation.display_field,
            relationType: entity.relation.relation_type as RelationType,
            destinationModel: entity.relation.destination_model,
            relationTable: entity.relation.relation_table,
          }
        : undefined,
      sourceField: entity.source_field,
      createdAt: new Date(entity.created_at),
      updatedAt: new Date(entity.updated_at),
    };
  }

  static toJson(entity: Field): FieldRaw {
    return {
      id: entity.id,
      logical_name: entity.logicalName,
      physical_name: entity.physicalName,
      description: entity.description,
      type: entity.type,
      model_id: entity.modelId,
      required: entity.required,
      multiple_values: entity.multipleValues,
      placeholder: entity.placeholder,
      relation: entity.relation
        ? {
            id: entity.relation.id,
            physical_name: entity.relation.physicalName,
            display_field: entity.relation.displayField,
            relation_type: entity.relation.relationType,
            destination_model: entity.relation.destinationModel,
            relation_table: entity.relation.relationTable,
          }
        : undefined,
      source_field: entity.sourceField,
      created_at: entity.createdAt.toISOString(),
      updated_at: entity.updatedAt.toISOString(),
    };
  }
}
