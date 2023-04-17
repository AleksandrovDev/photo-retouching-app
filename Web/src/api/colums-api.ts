import { $api } from './axios';

export class ColumnsApi {
  async getColumns(entityType: string) {
    const { data } = await $api.get(`/columns/${entityType}`);
    return data;
  }
}
