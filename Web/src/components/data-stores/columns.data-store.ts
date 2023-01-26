import { makeAutoObservable, toJS } from "mobx";
import { DataStoreState } from ".";
import { ColumnsApi } from "../../api/colums-api";
import { EntityTypesDataStore } from "./entity-types.data-store";

export class ColumnsDataStore {
  public columnsInternal: any = [];
  private readonly state: DataStoreState = DataStoreState.LOADING;

  constructor(private readonly columnsApi: ColumnsApi) {
    makeAutoObservable(this)
  }

  async loadColumns(selectedEntityType) {
    this.columnsInternal = await this.columnsApi.getColumns(selectedEntityType);
  }

  get columns() {
    return toJS(this.columnsInternal);
  }
}