import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import { Link as RouterLink } from 'react-router-dom';
import { Link } from '@mui/material';

const pages = [
	{ name: 'About Me', href: '/about' },
	{ name: 'Contacts', href: '/contacts' },
	{ name: 'Blog', href: '/blog' },
	{ name: 'Portfolio', href: '/portfolio' },
];

export function TopMenuSection() {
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
			position='absolute'
			sx={{ boxShadow: 'none', paddingTop: '5%' }}
		>
			<Container maxWidth='xl'>
				<Toolbar
					color='primary'
					disableGutters
					sx={{ flexDirection: 'column' }}
				>
					{/* <CameraAltIcon color='primary' sx={{ display: { xs: 'none', md: 'flex' }, mr: 1 }} /> */}
					<Typography
						variant='h5'
						noWrap
						component='a'
						href='/'
						sx={{
							mr: 2,
							display: { xs: 'none', md: 'flex' },
						}}
					>
						{logoName}
					</Typography>

					<Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' }, flexDirection: 'column' }}>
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
					{/* <CameraAltIcon color='primary' sx={{ display: { xs: 'flex', md: 'none' }, mr: 1 }} /> */}
					<Typography
						variant='h5'
						noWrap
						component='a'
						href=''
						sx={{
							mr: 2,
							display: { xs: 'flex', md: 'none' },
						}}
					>
						{logoName}
					</Typography>
					<Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, flexDirection: 'row-reverse', mr: 1 }}>
						{pages.map((page) => (
							<Link
								underline='hover'
								component={RouterLink}
								to={page.href}
								key={page.name}
								style={{}}
							>
								<Button
									onClick={handleCloseNavMenu}
									sx={{ my: 2, display: 'block' }}
								>
									<Typography variant='h6'>{page.name}</Typography>
								</Button>
							</Link>
						))}
					</Box>
				</Toolbar>
			</Container>
		</AppBar>
	);
}

export default TopMenuSection;
