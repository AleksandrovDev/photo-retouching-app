import React from 'react';
import { PAGES } from '../../constants';
import CollapsedMenu from './collapsed-menu';
import HorizontalMenu, { Colors } from './horizontal-menu';

interface NavBarProps {
	enableCollapsed?: boolean;
	currentPage?: string;
	buttonColor?: Colors;
}

export const NavBar = (props: NavBarProps) => {
	const { currentPage = '', buttonColor, enableCollapsed = true } = props;

	return (
		<>
			{enableCollapsed ? (
				<CollapsedMenu
					pages={PAGES}
					currentPage={currentPage}
				/>
			) : null}

			<HorizontalMenu
				pages={PAGES}
				buttonColor={buttonColor}
				currentPage={currentPage}
			/>
		</>
	);
};
