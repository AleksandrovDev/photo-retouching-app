import { Button, Typography } from '@mui/material';
import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { EntityTypesAutocomplete } from '../autocomplete/entity-types-autocomplete/entity-types.autocomplete';
import { AdminUiStoresContext } from '../ui-stores/admin.ui-store';

interface AdminHeaderProps {
	actions: {
		name: string;
		handleAction: () => void;
	}[];
}

export const AdminHeader = (props: AdminHeaderProps) => {
	const store = React.useContext(AdminUiStoresContext);

	return (
		<>
			<EntityTypesAutocomplete
				onChangeHandler={(_, value) => store.onEntityTypeChange(value)}
			/>

			{/* <Button
				variant='outlined'
				color='secondary'
				onClick={() => store.createCategory('HI')}
			>
				Create category
			</Button> */}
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
