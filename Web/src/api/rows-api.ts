import { $api } from './axios';

// TODO: Unify all apis, think how to replace with reactquery
export class RowsApi {
  async get(entityTypeId) {
    const { data } = await $api.get(`/${entityTypeId}`);
    return data;
  }
}
