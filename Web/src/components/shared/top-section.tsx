import { AppBar, Toolbar } from '@mui/material';
import React from 'react';
import { colors } from '../../themes/default-colors';
import Logo from './logo';
import { NavBar } from './nav-bar';

interface TopMenuProps {
	currentPage: string;
}

export const TopSection = React.memo((props: TopMenuProps) => {
	console.debug('rendering top menu');
	return (
		<AppBar
			position='relative'
			sx={{
				borderBottom: '1px solid #aaaaaa',
			}}
		>
			<Toolbar
				variant='dense'
				disableGutters
				sx={{
					justifyContent: 'space-between',
					
					width: '100%',
				}}
			>
				<Logo color={colors.dark} />
				<NavBar
					currentPage={props.currentPage}
					buttonColor={'secondary'}
				/>
			</Toolbar>
		</AppBar>
	);
});
