import React from 'react';

import { AdminProvider } from '../../compatibility/admin-provider';
import { AdminPage } from './admin-page';
import { BaseApiStorage } from '../../api/base-api/base-api-storage';
import { Category } from '../../business/categories/category';
import { BaseApi } from '../../api/base-api/base-api';
import { EntityType } from '../../business/entity-types/entity-type';
import { Photo } from '../../business/photos/photo';

export const AdminPageWithContext = () => {
	const categoriesApi = new BaseApi<Category>('categories');
	const categoriesStorage = new BaseApiStorage<Category>(categoriesApi);

	const entityTypesApi = new BaseApi<EntityType>('entity-types');
	const entityTypesStorage = new BaseApiStorage<EntityType>(entityTypesApi);

	const photosApi = new BaseApi<Photo>('photos');
	const photosStorage = new BaseApiStorage<Photo>(photosApi);

	return (
		<>
			<AdminProvider
				storages={{
					categoriesStorage,
					entityTypesStorage,
					photosStorage,
				}}
			>
				<AdminPage />
			</AdminProvider>
		</>
	);
};
