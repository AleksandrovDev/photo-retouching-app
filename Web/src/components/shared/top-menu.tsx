import { AppBar, Container, Toolbar } from '@mui/material';
import React from 'react';
import { PAGES } from '../../constants';
import HorizontalMenu from './horizontal-menu';
import CollapsedMenu from './collapsed-menu';
import Logo from './logo';

interface TopMenuProps {
	currentPage: string;
}

export const TopMenu = (props: TopMenuProps) => {
	console.log('rendering top menu');
	return (
		<AppBar
			position='sticky'
			sx={{
				borderBottom: '1px solid #aaaaaa',
				flexDirection: 'row',
				justifyContent: 'space-between',
				color: 'secondary.main',
			}}
		>
			<Container maxWidth='xl'>
				<Toolbar
					variant='dense'
					disableGutters
					sx={{
						color: 'secondary.main',
						justifyContent: 'space-between',
					}}
				>
					<Logo />
					<CollapsedMenu />
					<HorizontalMenu
						pages={PAGES}
						justifyContent={'flex-start'}
						buttonColor={'secondary'}
						currentPage={props.currentPage}
					/>
				</Toolbar>
			</Container>
		</AppBar>
	);
};
