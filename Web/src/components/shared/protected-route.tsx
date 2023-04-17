import React, { FC, ReactElement, useContext } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { LoginPage } from '../login-page/login-page';
import { UserContext } from '../../App';
import { observer } from 'mobx-react-lite';

export const ProtectedRoute: FC<{ children: ReactElement }> = observer(
  ({ children }) => {
    const [, setUser] = useLocalStorage('userName', null);
    const { userUiStore } = useContext(UserContext);

    if (!userUiStore.isAuth) {
      console.debug('Not authenticated');
      return <LoginPage setUser={setUser} />;
    } else {
      return children;
    }
  },
);
