import { makeAutoObservable } from "mobx";
import { DataStoreState } from ".";
import { BaseApiStorage } from "../../api/base-api/base-api-storage";
import { EntityType } from "../../business/entity-types/entity-type";

export class EntityTypesDataStore {
  protected state: DataStoreState = DataStoreState.LOADING;
	protected data: EntityType[] = [];

	constructor(private readonly entityTypesStorage: BaseApiStorage<EntityType>) {
		makeAutoObservable(this);
		this.init();
	}

	public init() {
		console.debug('Init entityTypes data store');
		void this.loadEntityTypes();
	}
	
	public async loadEntityTypes(): Promise<void> {
		try {
			this.data = await this.entityTypesStorage.getAll();
			this.state = DataStoreState.LOADED;
		} catch (error) {
			console.error('Unexpected error occured while loading entity types', error);
			this.state = DataStoreState.ERROR;

			throw error;
		}
	}

	public async createEntityType(createEntityTypeDto) {
		return this.entityTypesStorage.create(createEntityTypeDto);
	}

	get isReady(): boolean {
		return this.state === DataStoreState.LOADED;
	}

	get loadedData() {
		return this.data;
	}
}
