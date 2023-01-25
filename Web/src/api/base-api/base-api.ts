import axios from 'axios';

export class BaseApi<T> {
	constructor(private readonly path: string) {}

	async getAll(): Promise<T[]> {
		const res = await axios.get(`http://localhost:9000/${this.path}`);
		return res.data;
	}

  async post(postDto): Promise<T> {
    const res = await axios.post(`http://localhost:9000/${this.path}`, postDto);
    return res.data;
  }

	async delete(id: string) {
		const res = await axios.delete(`http://localhost:9000/${this.path}/${id}`);
		return res.data;
	}
}
