import axios from "axios";

export class RowsApi {
  async get(entityTypeId) {
    const { data } = await axios.get(`http://localhost:9000/${entityTypeId}`)
    return data;
  }
}