import { UiStoreState } from '.';
import { ColumnsDataStore } from '../data-stores/columns.data-store';
import { EntityTypesUiStore } from './entity-types.ui-store';

export class ColumnsUiStore {
	// private readonly columns: any;
	private readonly state: UiStoreState = UiStoreState.LOADING;

	constructor(private readonly columnsDataStore: ColumnsDataStore) {}

	get columns() {
		return this.columnsDataStore.columns.map((column: string) => ({
			field: column,
			headerName: column,
			width: 100,
		}));
  }

	async loadData(entityTypeId: string) {
		await this.columnsDataStore.loadColumns(entityTypeId);
	}
}
