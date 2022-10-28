import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { Homepage } from '../Pages/Homepage';
import { PortfolioPage } from '../Pages/PortfolioPage';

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
])