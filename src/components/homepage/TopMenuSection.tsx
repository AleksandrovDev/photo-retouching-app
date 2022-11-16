import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import MenuItem from '@mui/material/MenuItem';
import HorizontalMenu from './HorizontalMenu';
import Logo from '../shared/Logo';
import { pages } from '../constants';
import { CollapsedMenu } from '../shared/CollapsedMenu';

export function TopMenuSection({ position }) {
	return (
		<AppBar
			color='transparent'
			position={position}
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
