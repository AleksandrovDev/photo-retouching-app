import React from 'react';
import { AdminDataStoresContext } from '../components/data-stores';
import { AdminUiStoresContext } from '../components/ui-stores/admin.ui-store';
import { AdminStorages } from './admin-storages';
import { StoreFactory } from './store.factory';

export interface AdminProviderProps {
	children: React.ReactNode;
	storages: AdminStorages;
}

export const AdminProvider: React.FC<AdminProviderProps> = (props) => {
	const { children, storages } = props;

	const adminDataStores = StoreFactory.createAdminDataStores(storages);
	const adminUiStores = StoreFactory.createAdminUiStores(adminDataStores);
	return (
		<AdminDataStoresContext.Provider value={adminDataStores}>
			<AdminUiStoresContext.Provider value={adminUiStores}>{children}</AdminUiStoresContext.Provider>
		</AdminDataStoresContext.Provider>
	);
};
