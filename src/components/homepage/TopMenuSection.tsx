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
import { HorizontalMenu } from './HorizontalMenu';
import { Logo } from '../shared/Logo';

const pages = [
	{ name: 'About Me', href: '/about' },
	{ name: 'Contacts', href: '/contacts' },
	{ name: 'Blog', href: '/blog' },
	{ name: 'Portfolio', href: '/portfolio' },
];

export function TopMenuSection({position}) {
	const logoName = 'ALEKSANDROVA RETOUCH';

	const [anchorElNav, setAnchorElNav] = React.useState<null | HTMLElement>(null);

	const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
		setAnchorElNav(event.currentTarget);
	};

	const handleCloseNavMenu = () => {
		setAnchorElNav(null);
	};

	return (
		<AppBar
			color='transparent'
			position={position}
			sx={{ boxShadow: 'none', paddingTop: '5%' }}
		>
			<Container maxWidth='xl'>
				<Toolbar
					disableGutters
					sx={{ flexDirection: 'column', color: 'primary.main' }}
				>
					<Logo />

					<Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
						<IconButton
							size='large'
							aria-label='account of current user'
							aria-controls='menu-appbar'
							aria-haspopup='true'
							onClick={handleOpenNavMenu}
							color='primary'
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
									key={page.name}
									onClick={handleCloseNavMenu}
									href={page.href}
								>
									<Typography textAlign='center'>{page.name}</Typography>
								</MenuItem>
							))}
						</Menu>
					</Box>
					<HorizontalMenu pages={pages} justifyContent={'center'} buttonColor={'primary'}/>
				</Toolbar>
			</Container>
		</AppBar>
	);
}

