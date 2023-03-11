import { DataStoreState } from ".";
import { BaseApiStorage } from "../../api/base-api/base-api-storage";

export abstract class BaseDataStore<T> {
  protected state: DataStoreState = DataStoreState.LOADING;
  protected data: T[];

  constructor(protected readonly storage: BaseApiStorage<T>) {
		this.init();
	}

	public init() {
		console.debug('Init base data store');
		this.loadData();
	}

  public async loadData(): Promise<void> {
		console.debug('Load data');
		try {
			this.data = await this.storage.getAll();
			this.state = DataStoreState.LOADED;
		} catch (error) {
			console.error('Unexpected error occured while loading categories', error);
			this.state = DataStoreState.ERROR;

			throw error;
		}
	}

	get isReady(): boolean {
		return this.state === DataStoreState.LOADED;
	}

	get loadedData() {
		return this.data;
	}
}