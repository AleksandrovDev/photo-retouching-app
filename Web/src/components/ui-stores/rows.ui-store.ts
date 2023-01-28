import { makeAutoObservable, toJS } from "mobx";
import { UiStoreState } from ".";
import { RowsDataStore } from "../data-stores/rows.data-store";

export class RowsUiStore {
  public state: UiStoreState = UiStoreState.LOADING;

  constructor(private readonly rowsDataStore: RowsDataStore) {
    makeAutoObservable(this);
  }

  get rows() {
    return toJS(this.rowsDataStore.rows);
  }
  
  get isReady() {
    return this.state === UiStoreState.LOADED && this.rowsDataStore.isReady;
  }

  async loadData(entityTypeId: string) {
    this.state = UiStoreState.LOADING;
    switch (entityTypeId) {
      
      case 'photo':
        await this.rowsDataStore.loadData('photos');
        break;
      case 'category':
        await this.rowsDataStore.loadData('categories');
        break;
      default:
        throw new Error(`Unknown entityType id ${entityTypeId}`)
    }
    this.state = UiStoreState.LOADED;
  }
}