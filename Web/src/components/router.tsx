import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { AboutPage } from './about-page/about-page';
import { AdminPageWithContext } from './admin-page/admin-page-with-context';
import { Homepage } from './homepage/homepage';
import { LoginPage } from './login-page/login-page';
import { PortfolioPage } from './portfolio-page/portfolio-page';
import { ProtectedRoute } from './shared/protected-route';
import { TermsPage } from './terms-page/terms-page';

// TODO: Add redirect to main page for unexisting pages

export const Router = createBrowserRouter([
	{
		path: '/',
		element: <Homepage />,
		errorElement: <Homepage />,
	},
	{
		path: 'portfolio/',
		element: <PortfolioPage />,
	},
	{
		path: 'terms/',
		element: <TermsPage />,
	},
	{
		path: 'about/',
		element: <AboutPage />,
	},
	{
		path: 'admin/',
		element: (
			<ProtectedRoute>
				<AdminPageWithContext />
			</ProtectedRoute>
		),
	},
]);
