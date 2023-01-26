import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Container from '@mui/material/Container';
import HorizontalMenu from './horizontal-menu';
import Logo from '../shared/logo';
import { pages } from '../../constants';
import CollapsedMenu from '../shared/collapsed-menu';

export function TopMenuSection() {
	return (
		<AppBar
			color='transparent'
			position={'absolute'}
			sx={{ boxShadow: 'none', paddingTop: '5%' }}
		>
			<Container maxWidth='xl'>
				<Toolbar
					disableGutters
					sx={{ flexDirection: {xs:'row', md:'column'}, color: 'primary.main', justifyContent: 'center' }}
				>
					<Logo />
					<CollapsedMenu />
					<HorizontalMenu
						pages={pages}
						justifyContent={'center'}
						buttonColor={'primary'}
						currentPage={''}
					/>
				</Toolbar>
			</Container>
		</AppBar>
	);
}
