import { RowsDataStore } from "../data-stores/rows.data-store";

export class RowsUiStore {
  constructor(private readonly rowsDataStore: RowsDataStore) {}

  get rows() {
    return this.rowsDataStore.rows;
  }

  loadData(entityTypeId: string) {
    switch (entityTypeId) {
      case 'photo':
        return this.rowsDataStore.loadData('photos');
      case 'category':
        return this.rowsDataStore.loadData('categories');
      default:
        throw new Error(`Unknown entityType id ${entityTypeId}`)
    }
    
  }
}