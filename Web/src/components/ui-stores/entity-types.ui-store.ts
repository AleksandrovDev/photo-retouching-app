import { makeAutoObservable, toJS, when } from "mobx";
import { UiStoreState } from ".";
import { EntityType } from "../../business/entity-types/entity-type";
import { EntityTypesDataStore } from "../data-stores/entity-types.data-store";

export class EntityTypesUiStore {
  protected state: UiStoreState = UiStoreState.LOADING;

  protected selectedEntityTypeInternal: EntityType;

  constructor(
    protected readonly entityTypesDataStore: EntityTypesDataStore,
    ) {
      makeAutoObservable(this)
      when(
        () => this.entityTypesDataStore.isReady,
        () => this.init(),
      )
  }

  public async createEntityTpe(createEntityTypeDto) {
    const newEntityType = await this.entityTypesDataStore.createEntityType(createEntityTypeDto);
    return newEntityType;
  }
  
  public init() {
    this.selectedEntityTypeInternal = this.entityTypesDataStore.loadedData[0];
    this.state = UiStoreState.LOADED;
  }

  public get isReady() {
    return this.state === UiStoreState.LOADED && this.entityTypesDataStore.isReady;
  }

  public get selectedEntityType() {
    return toJS(this.selectedEntityTypeInternal);
  }

  public get entityTypes() {
    return this.entityTypesDataStore.loadedData;
  }

  public setSelectedEntityType(value: EntityType) {
    const selectedEntityType = toJS(value);
    this.selectedEntityTypeInternal = selectedEntityType;
  }
}