import {
	Button,
	Divider,
	Typography,
	useMediaQuery,
	useTheme,
} from '@mui/material';
import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { LOGO_NAME } from '../../constants';
import { colors } from '../../themes/default-colors';
import './shine.css'

interface LogoProps {
	color: string;
}


// TODO: Add shine animation
function Logo(props: LogoProps) {
	const { color = 'inherit' } = props;
	
	const glowColor = color === colors.dark ? colors.accentBlue : 'hsl(0, 0%, 60%)';
	// TODO: change to theme colors

	const theme = useTheme();
	const smallScreen = useMediaQuery(theme.breakpoints.down('md'));

	console.debug('Logo rendering');
	// console.log(color);
	// TODO: Fix logo color on white background
	return (
		<Button
			component={RouterLink}
			to={'/'}
			sx={{
				mr: 2,
				ml: 2,
				display: { xs: 'flex', md: 'flex' },
				color,
				textAlign: 'center',
				flexDirection: 'column',
			}}
		>
			<Typography fontSize={smallScreen ? '1.3em' : '0.9em'} sx={{
				animation: 'shine 7s Infinite linear',
				background: `linear-gradient(0.25turn , ${color} 0, ${glowColor} 50%, ${color} 100%)`,
				WebkitTextFillColor: 'transparent',
				WebkitBackgroundClip: 'text',
				animationFillMode: 'both',
				// animationIterationCount: 1,
			}}>
				{LOGO_NAME}
			</Typography>
		</Button>
	);
}

export default React.memo(Logo);
