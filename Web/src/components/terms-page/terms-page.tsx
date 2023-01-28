import { Paper, Typography } from '@mui/material';
import React from 'react';
import { IMPORTANT } from '../../constants';
import { TopMenu } from '../shared/top-menu';

export const TermsPage = () => {
	return (
		<>
			<TopMenu currentPage={'Terms'} />
			<Paper elevation={10}>
				<Typography variant='h5'>Important</Typography>
				<Typography variant='body2'>{IMPORTANT}</Typography>
			</Paper>
		</>
	);
};
