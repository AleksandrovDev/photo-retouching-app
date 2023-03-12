import axios from 'axios';
import { API_URL } from '../../constants';

export class BaseApi<T> {
  constructor(private readonly path: string) {}

  async getAll(): Promise<T[]> {
    const res = await axios.get(`${API_URL}/${this.path}`, {
      headers: {
        Authorization: `Bearer ${JSON.parse(
          window.localStorage.getItem('token') ?? '',
        )}`,
      },
    });
    return res.data;
  }

  async post(postDto: any): Promise<T> {
    const res = await axios.post(`${API_URL}/${this.path}`, postDto, {
      headers: {
        Authorization: `Bearer ${JSON.parse(
          window.localStorage.getItem('token') ?? '',
        )}`,
      },
    });
    return res.data;
  }

  async patch(patchDto: any, id: string): Promise<T> {
    const res = await axios.patch(`${API_URL}/${this.path}/${id}`, patchDto, {
      headers: {
        'content-type': 'application/x-www-form-urlencoded',
        Authorization: `Bearer ${JSON.parse(
          window.localStorage.getItem('token') ?? '',
        )}`,
      },
    });
    return res.data;
  }

  async delete(id: string) {
    const res = await axios.delete(`${API_URL}/${this.path}/${id}`, {
      headers: {
        Authorization: `Bearer ${JSON.parse(
          window.localStorage.getItem('token') ?? '',
        )}`,
      },
    });
    return res.data;
  }
}
