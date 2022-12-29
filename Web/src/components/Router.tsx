import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { AdminPage } from '../pages/AdminPage';
import { Homepage } from '../pages/Homepage';
import { PortfolioPage } from '../pages/PortfolioPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Homepage />,
    errorElement: <div>Error has been occured</div>
  },
  {
    path: 'portfolio/',
    element: <PortfolioPage />
  }
  ,
  {
    path: 'admin/',
    element: <AdminPage />
  }
])