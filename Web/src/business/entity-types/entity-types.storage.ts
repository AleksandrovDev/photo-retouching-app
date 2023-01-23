import { EntityType } from "./entity-type";

export interface EntityTypesStorage {
  getAll(): Promise<EntityType[]>
}