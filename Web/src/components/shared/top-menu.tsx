import { Box } from '@mui/material';
import React from 'react';
import { pages } from '../../constants';
import HorizontalMenu from '../homepage/horizontal-menu';
import CollapsedMenu from './collapsed-menu';

export const TopMenu = (props) => {
	return (
		<Box>
			<CollapsedMenu />
			<HorizontalMenu
				pages={pages}
				justifyContent={'flex-start'}
				buttonColor={'secondary'}
				currentPage={props.currentPage}
			/>
		</Box>
	);
};
