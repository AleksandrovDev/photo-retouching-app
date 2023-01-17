import { Button, Typography } from '@mui/material';
import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { AdminDataStoresContext } from '../data-stores';
import { AdminUiStoresContext } from '../ui-stores/admin.ui-store';

// enum ACTIONS {
// 	CREATE = 'create',
// 	UPDATE = 'update',
// 	DELETE = 'delete',
// }

interface AdminHeaderProps {
	actions: {
    name: string,
    handleAction: () => void,
  }[]
}

export const AdminHeader = (props: AdminHeaderProps) => {
	// const actions = Object.keys(ACTIONS);
	const store = React.useContext(AdminUiStoresContext);
	let res = null;
	React.useEffect(() => {
		async function load() {
			// await store.categoriesUiStore.loadCategories();
			// res = store.categoriesDataStore.data
			// console.log(res);
		}
		load();
	})



	return (
		<>
		<Button variant='outlined' color='secondary' onClick={() => store.createCategory('HI')}>Create category</Button>
		{res}
			{props.actions.map((action) => (
				<Button
					variant='outlined'
					color='secondary'
					onClick={() => action.handleAction()}
				>
					<Typography
						variant='body1'
						color={'secondary'}
					>
						{action.name}
					</Typography>
				</Button>
			))}

			<Button
				component={RouterLink}
				to={'/portfolio'}
				variant='outlined'
				color='secondary'
				sx={{ float: 'right' }}
			>
				<Typography
					variant='body1'
					color={'secondary'}
				>
					Go to portfolio
				</Typography>
			</Button>
		</>
	);
};
