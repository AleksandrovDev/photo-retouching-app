import axios from 'axios';
import { API_URL } from '../constants';
import { AuthResponse } from '../models/AuthResponse';
import { toast } from 'react-toastify';

export const $api = axios.create({
  withCredentials: true,
  baseURL: API_URL,
});

$api.interceptors.request.use((config) => {
  config.headers.Authorization = `Bearer ${JSON.parse(
    window.localStorage.getItem('accessToken') ?? '',
  )}`;

  return config;
});

$api.interceptors.response.use(
  (config) => {
    return config;
  },
  async (error) => {
    const originalRequest = error.config;
    if (
      error.response.status === 401 &&
      error.config &&
      !error.config._isRetry
    ) {
      originalRequest._isRetry = true;
      try {
        const response = await axios.get<AuthResponse>(
          `${API_URL}/auth/refresh`,
          {
            withCredentials: true,
          },
        );

        localStorage.setItem(
          'accessToken',
          JSON.stringify(response.data.accessToken),
        );
        localStorage.setItem('userName', JSON.stringify(response.data.login));

        return $api.request(originalRequest);
      } catch (err) {} // TODO: do something
    }
    toast.error(error.response.data.message);
  },
);
