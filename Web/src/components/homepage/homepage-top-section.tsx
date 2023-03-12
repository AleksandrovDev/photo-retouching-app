import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Logo from '../shared/Logo';
import { WithFadeEffectOnAppearChildren } from '../shared/HOCs/with-fade-effect-on-appear';
import { NavBar } from '../shared/nav-bar';
import { Divider, useMediaQuery, useTheme } from '@mui/material';
import { colors } from '../../themes/default-colors';

export function HomePageTopSection() {
	console.debug('rendering top menu section');

	const theme = useTheme();
	const smallScreen = useMediaQuery(theme.breakpoints.down('md'));

	return (
		<AppBar
			color='transparent'
			position='absolute'
			sx={{ boxShadow: 'none', paddingTop: '5%' }}
		>
			<WithFadeEffectOnAppearChildren>
				<Toolbar
					variant='dense'
					disableGutters
					sx={{
						flexDirection: { md: 'column', sx: 'row' },
						color: 'primary.main',
						justifyContent: {md: 'space-between', xs: 'space-around'},
					}}
				>
					<Logo color={colors.white}/>
					{smallScreen ? null : (
						<Divider
							variant='fullWidth'
							light
							sx={{
								width: '7%',
								marginBottom: '1%',
								borderColor: (theme) => theme.palette.primary.dark,
							}}
						/>
					)}
					<NavBar buttonColor={'primary'} enableCollapsed={false}/>
				</Toolbar>
			</WithFadeEffectOnAppearChildren>
		</AppBar>
	);
}
