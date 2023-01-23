import { BaseApi } from '../../api/base-api/base-api';

export interface BaseStorage<T> {
	readonly api: BaseApi<T>;
	getAll(): Promise<T[]>;
	create(createDto): Promise<T>;
}
