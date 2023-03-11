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

interface LogoProps {
	color?: string;
}

function Logo(props: LogoProps) {
	const { color = 'inherit' } = props;

	const theme = useTheme();
	const smallScreen = useMediaQuery(theme.breakpoints.down('md'));

	console.debug('Logo rendering');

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
			<Typography fontSize={smallScreen ? '1.3em' : '0.9em'}>
				{LOGO_NAME}
			</Typography>
		</Button>
	);
}

export default React.memo(Logo);
