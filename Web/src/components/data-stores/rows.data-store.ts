import { makeAutoObservable, toJS } from "mobx";
import { DataStoreState } from ".";
import { BaseApi } from "../../api/base-api/base-api";
import { RowsApi } from "../../api/rows-api";

export class RowsDataStore {
  protected rowsInternal: any = [];
  protected state: DataStoreState = DataStoreState.LOADING;

  constructor(
    private rowsApi: RowsApi
  ) {
    makeAutoObservable(this);
  }

  async loadData(entityTypeId: string) {
    this.state = DataStoreState.LOADING;
    this.rowsInternal = await this.rowsApi.get(entityTypeId);
    this.state = DataStoreState.LOADED;
  }

  get rows() {
    return toJS(this.rowsInternal);
  }

  get isReady() {
    return this.state === DataStoreState.LOADED;
  }
}