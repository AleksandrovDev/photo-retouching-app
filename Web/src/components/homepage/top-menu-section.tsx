import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Container from '@mui/material/Container';
import HorizontalMenu from './horizontal-menu';
import Logo from '../shared/logo';
import { PAGES } from '../../constants';
import CollapsedMenu from '../shared/collapsed-menu';
import { CSSTransition } from 'react-transition-group';

export function TopMenuSection() {
	return (
		
		<AppBar
			color='transparent'
			position={'absolute'}
			sx={{ boxShadow: 'none', paddingTop: '5%' }}
		>
			<CSSTransition
		appear={true}
		in={true}
		timeout={3000}
		classNames='my-node'
	>
			<Container maxWidth='xl'>
				<Toolbar
					disableGutters
					sx={{ flexDirection: {xs:'row', md:'column'}, color: 'primary.main', justifyContent: 'center' }}
				>
					<Logo />
					<CollapsedMenu />
					<HorizontalMenu
						pages={PAGES}
						justifyContent={'center'}
						buttonColor={'primary'}
						currentPage={''}
					/>
				</Toolbar>
			</Container>
			</CSSTransition>
		</AppBar>
		
	);
}
