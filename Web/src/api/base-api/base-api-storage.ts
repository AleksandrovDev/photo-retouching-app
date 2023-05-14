import { BaseApi } from './base-api';

export class BaseApiStorage<T> {
	constructor(protected readonly api: BaseApi<T>) {}

	public getAll(): Promise<T[]> {
		return this.api.getAll();
	}

  public create(postDto: unknown) {
    return this.api.post(postDto);
  }

	public update(updateDto: unknown, id) {
		return this.api.patch(updateDto, id);
	}

	public delete(id: string) {
		return this.api.delete(id);
	}

	public updateMany(entities: any[]) {
		return this.api.updateMany(entities);
	}
}
