import { Box, Button, Typography } from '@mui/material';
import React, { useContext } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { EntityTypesAutocomplete } from '../autocomplete/entity-types-autocomplete/entity-types.autocomplete';
import { AdminUiStoresContext } from '../ui-stores/admin.ui-store';
import { UserContext } from '../../App';

interface AdminHeaderProps {
	actions: {
		name: string;
		handleAction: () => void;
	}[];
}

export const AdminHeader = (props: AdminHeaderProps) => {
	const store = React.useContext(AdminUiStoresContext);
	const { userUiStore } = useContext(UserContext);

	return (
		<>
			<Box
				display={'flex'}
				justifyContent={'space-between'}
			>
				<Box
					width={'15%'}
					paddingTop={'1%'}
				>
					{' '}
					<EntityTypesAutocomplete
						onChangeHandler={(_, value) => store.onEntityTypeChange(value)}
					/>
				</Box>
				{userUiStore.login ? `Hello, ${userUiStore.login}` : ''}
			</Box>

			{props.actions.map((action) => (
				<Button
					key={action.name}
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
				variant='outlined'
				color='secondary'
				sx={{ float: 'right' }}
				onClick={() => store.photosUiStore.updateOrder()}
			>
				<Typography
					variant='body1'
					color={'secondary'}
				>
					Update order
				</Typography>
			</Button>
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
