import React from 'react';

import { CategoriesApiStorage } from '../../api/categories/categories-api-storage';
import { CategoriesApi } from '../../api/categories/categories-api';
import { AdminProvider } from '../../compatibility/admin-provider';
import { AdminPage } from './admin-page';

export function AdminPageWithContext() {
	const categoriesApi = new CategoriesApi();
	const categoriesStorage = new CategoriesApiStorage(categoriesApi);

	return (
		<>
			<AdminProvider
				storages={{
					categoriesStorage,
				}}
			>
				<AdminPage />
			</AdminProvider>
		</>
	);
}
