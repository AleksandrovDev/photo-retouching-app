import axios from "axios";
import { API_URL } from "../constants";

export class ColumnsApi {
  async getColumns(entityType: string) {
    const { data } = await axios.get(`${API_URL}/columns/${entityType}`);
    return data;
  }
}