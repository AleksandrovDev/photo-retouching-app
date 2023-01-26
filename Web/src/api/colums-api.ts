import axios from "axios";

export class ColumnsApi {
  async getColumns(entityType: string) {
    const { data } = await axios.get(`http://localhost:9000/columns/${entityType}`);
    return data;
  }
}