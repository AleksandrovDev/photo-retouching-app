import axios from "axios";
import { API_URL } from "../constants";

export class RowsApi {
  async get(entityTypeId) {
    const { data } = await axios.get(`${API_URL}/${entityTypeId}`)
    return data;
  }
}