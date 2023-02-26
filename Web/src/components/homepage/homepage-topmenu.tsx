import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Container from '@mui/material/Container';
import HorizontalMenu from '../shared/horizontal-menu';
import Logo from '../shared/logo';
import { PAGES } from '../../constants';
import CollapsedMenu from '../shared/collapsed-menu';
import { withFadeEffectOnAppear } from '../shared/HOCs/with-fade-effect-on-appear';

export function TopMenuContainer() {
	return (
		<Container maxWidth='xl'>
			<Toolbar
				variant='dense'
				disableGutters
				sx={{
					flexDirection: 'column',
					color: 'primary.main',
					justifyContent: 'center',
				}}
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
	);
}

export function HomePageTopMenu() {
	// TODO: Unify with TopMenu
	console.log('rendering top menu section');
	const TopMenuContainerWithFade = withFadeEffectOnAppear(TopMenuContainer);
	return (
		<AppBar
			color='transparent'
			position='absolute'
			sx={{ boxShadow: 'none', paddingTop: '5%' }}
		>
			<TopMenuContainerWithFade />
		</AppBar>
	);
}
