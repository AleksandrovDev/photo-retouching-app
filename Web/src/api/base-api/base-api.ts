import { API_URL } from '../../constants';
import { $api } from '../axios';

export class BaseApi<T> {
  constructor(private readonly path: string) {}

  async getAll(): Promise<T[]> {
    const res = await $api.get(`/${this.path}`);
    return res.data;
  }

  async post(postDto: any): Promise<T> {
    const res = await $api.post(`/${this.path}`, postDto);
    return res.data;
  }

  async patch(patchDto: any, id: string): Promise<T> {
    const res = await $api.patch(`${API_URL}/${this.path}/${id}`, patchDto);
    return res.data;
  }

  async delete(id: string) {
    const res = await $api.delete(`${API_URL}/${this.path}/${id}`);
    return res.data;
  }

  async updateMany(entities: any[]) {
    const res = await $api.patch(`${API_URL}/${this.path}/updateMany`, entities);
    return res.data;
  }
}
