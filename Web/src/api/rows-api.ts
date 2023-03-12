import axios from "axios";
import { API_URL } from "../constants";

// TODO: Unify all apis, think how to replace with reactquery
export class RowsApi {
  async get(entityTypeId) {
    const { data } = await axios.get(`${API_URL}/${entityTypeId}`, {
      headers: {
				'Authorization': `Bearer ${JSON.parse(window.localStorage.getItem('token') ?? '')}`,
			}
    })
    return data;
  }
}