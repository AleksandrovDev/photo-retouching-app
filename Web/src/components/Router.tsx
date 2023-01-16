import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { AdminPage } from './admin-page/admin-page';
import { Homepage } from './homepage/homepage';
import { PortfolioPage } from './portfolio-page/portfolio-page';

export const Router = createBrowserRouter([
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