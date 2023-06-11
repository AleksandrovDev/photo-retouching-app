
import React, { StrictMode, createContext, useContext, useEffect } from 'react';
import { ScopedCssBaseline, ThemeProvider } from '@mui/material';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider } from 'react-router-dom';
import { Router } from './components/router';
import { ToastContainer } from 'react-toastify';
import theme from './themes/theme';
import { UserUiStore } from './components/ui-stores/user.ui-store';
import { removeLoadingDiv } from './components/shared/remove-loading-div';

interface State {
  userUiStore: UserUiStore;
}

const userUiStore = new UserUiStore();

export const queryClient = new QueryClient({
  // defaultOptions: {
  //   queries: {
  //     refetchOnWindowFocus: false,
  //     refetchOnmount: false,
  //     refetchOnReconnect: false,
  //     retry: false,
  //     staleTime: Infinity,
  //   }
  // }
});

export const UserContext = createContext<State>({
  userUiStore,
});

export const App = () => {
  const { userUiStore } = useContext(UserContext);
  // const location = useLocation();
  console.log(window.location.pathname);

  useEffect(() => {
    const accessToken = JSON.parse(localStorage.getItem('accessToken'));
    if (accessToken && accessToken !== 'undefined') {
      userUiStore.checkAuth();
    }

    removeLoadingDiv(false);
  }, []);

  return (
    <StrictMode>
      <ThemeProvider theme={theme}>
        <ScopedCssBaseline>
          <QueryClientProvider client={queryClient}>
            <ToastContainer />
            <UserContext.Provider
              value={{
                userUiStore,
              }}
            >
              <RouterProvider router={Router}></RouterProvider>
            </UserContext.Provider>
          </QueryClientProvider>
        </ScopedCssBaseline>
      </ThemeProvider>
    </StrictMode>
  );
};

export default App;
