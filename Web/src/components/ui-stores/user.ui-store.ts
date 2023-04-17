import axios from 'axios';
import { makeAutoObservable } from 'mobx';
import { API_URL } from '../../constants';
import { AuthResponse } from '../../models/AuthResponse';

export class UserUiStore {
  login = '';
  isAuth = false;

  constructor() {
    makeAutoObservable(this);
  }

  setAuth(bool: boolean) {
    console.log('setAuth', bool);
    this.isAuth = bool;
  }

  setUser(user: string) {
    this.login = user;
  }

  async checkAuth() {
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
      this.setAuth(true);
      this.setUser(response.data.login);
    } catch (e) {
      console.log(e.response?.data?.message);
    }
  }
}
