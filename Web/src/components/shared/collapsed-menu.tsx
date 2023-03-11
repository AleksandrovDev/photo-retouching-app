import { Box, IconButton, Menu, MenuItem, Typography } from '@mui/material';
import React from 'react';
import MenuIcon from '@mui/icons-material/Menu';
import { Link as RouterLink } from 'react-router-dom';
import { MenuProps } from './horizontal-menu';

// TODO: Add selection for the current page

interface CollapsedMenuProps extends Pick<MenuProps, 'pages' | 'currentPage'> {}

const CollapsedMenu = (props: CollapsedMenuProps) => {
	const { currentPage, pages } = props;
	console.debug('render collapsed menu');
	console.debug(currentPage, pages);
	const [anchorElNav, setAnchorElNav] = React.useState<null | HTMLElement>(
		null
	);

	const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
		setAnchorElNav(event.currentTarget);
	};

	const handleCloseNavMenu = () => {
		setAnchorElNav(null);
	};
	return (
		<Box sx={{ display: { xs: 'flex', md: 'none' } }}>
			<IconButton
				size='large'
				aria-label='account of current user'
				aria-controls='menu-appbar'
				aria-haspopup='true'
				onClick={handleOpenNavMenu}
				color={'inherit'}
			>
				<MenuIcon />
			</IconButton>
			<Menu
				id='menu-appbar'
				anchorEl={anchorElNav}
				anchorOrigin={{
					vertical: 'bottom',
					horizontal: 'left',
				}}
				keepMounted
				transformOrigin={{
					vertical: 'top',
					horizontal: 'left',
				}}
				open={Boolean(anchorElNav)}
				onClose={handleCloseNavMenu}
				sx={{
					display: { xs: 'block', md: 'none' },
					flexDirection: 'row-reverse',
				}}
			>
				{pages.map((page) => (
					<MenuItem
						component={RouterLink}
						key={page.name}
						onClick={handleCloseNavMenu}
						to={page.href}
						selected={page.name === currentPage}
					>
						<Typography
							textAlign='center'
							color='secondary.main'
						>
							{page.name}
						</Typography>
					</MenuItem>
				))}
			</Menu>
		</Box>
	);
};

export default React.memo(CollapsedMenu);
