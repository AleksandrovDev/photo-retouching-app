import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { AboutPage } from './about-page/about-page';
import { AdminPageWithContext } from './admin-page/admin-page-with-context';
import { Homepage } from './homepage/homepage';
import { PortfolioPage } from './portfolio-page/portfolio-page';
import { TermsPage } from './terms-page/terms-page';

export const Router = createBrowserRouter([
  {
    path: '/',
    element: <Homepage />,
    errorElement: <div>Error has been occured</div>
  },
  {
    path: 'portfolio/',
    element: <PortfolioPage />
  },
  {
    path: 'terms/',
    element: <TermsPage />
  },
  {
    path: 'about/',
    element: <AboutPage />
  }
  ,
  {
    path: 'admin/',
    element: <AdminPageWithContext />
  }
])