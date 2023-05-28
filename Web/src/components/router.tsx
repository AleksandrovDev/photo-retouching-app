import React, { Suspense, lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { AboutPage } from './about-page/about-page';
import { AdminPageWithContext } from './admin-page/admin-page-with-context';
import { Homepage } from './homepage/homepage';
import { PortfolioPage } from './portfolio-page/portfolio-page';
import { ProtectedRoute } from './shared/protected-route';
import { TermsPage } from './terms-page/terms-page';

// TODO: Add fallback component

const LazyAdmin = lazy(() =>
	import('./admin-page/admin-page-with-context').then((module) => ({
		default: module.AdminPageWithContext,
	}))
);

const LazyPortfolio = lazy(() =>
	import('./portfolio-page/portfolio-page').then((module) => ({
		default: module.PortfolioPage,
	}))
);

export const Router = createBrowserRouter([
	{
		path: '/',
		element: <Homepage />,
		errorElement: <Homepage />,
	},
	{
		path: 'portfolio/',
		element: (
			<PortfolioPage />
			// <Suspense fallback='LOADING'>
				// <LazyPortfolio />
			// </Suspense>
		),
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
				<Suspense fallback={'LOADING'}>
					<LazyAdmin />
				</Suspense>
				{/* <AdminPageWithContext /> */}
			</ProtectedRoute>
		),
	},
]);
