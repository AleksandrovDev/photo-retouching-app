import { Box, Stack } from '@mui/material';
import React from 'react';
import { PAGES } from '../../constants';
import HorizontalMenu from '../homepage/horizontal-menu';
import CollapsedMenu from './collapsed-menu';
import Logo from './logo';

export const TopMenu = (props) => {
	return (
		<Stack
				direction={'row'}
				justifyContent={'space-between'}
				position='sticky'
				top='0'
				zIndex={'2'}
				sx={{
					backgroundColor: '#fafafa',
					borderBottom: '1px solid #aaaaaa',
				}}
			>
				<Box
					display={'flex'}
					justifyContent={'center'}
				>
					<Logo />
				</Box>
		<Box>
			<CollapsedMenu />
			<HorizontalMenu
				pages={PAGES}
				justifyContent={'flex-start'}
				buttonColor={'secondary'}
				currentPage={props.currentPage}
			/>
		</Box>
		</Stack>
	);
};
