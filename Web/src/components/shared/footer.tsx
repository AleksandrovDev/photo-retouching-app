import { Box, Typography, useMediaQuery, useTheme } from '@mui/material';
import React from 'react';
import InstagramIcon from '@mui/icons-material/Instagram';
import EmailIcon from '@mui/icons-material/Email';
import './footer.css';
import { CONTACTS } from '../../constants';
import { WithFadeEffectOnAppearChildren } from './HOCs/with-fade-effect-on-appear';

export const Footer = ({ darkBackground, isSticky = true }) => {
	console.debug('Rendering footer');
	const theme = useTheme();
	const smallScreen = useMediaQuery(theme.breakpoints.down('md'));

	return (
		<Box
			position={isSticky && smallScreen ? 'sticky' : 'absolute'}
			width={'100%'}
			justifyContent={'center'}
			color={'white'}
			sx={{ bottom: '0%' }}
		>
				<WithFadeEffectOnAppearChildren>
				<Box
					bgcolor={darkBackground ? '#ffffff22' : '#fafafa'}
					padding={5}
					display='flex'
					justifyContent={'center'}
					flexWrap='wrap'
				>
					<Box
						display={'flex'}
						width={'40%'}
						justifyContent='space-around'
						fontSize={'1.2em'}
						sx={
							(theme) => ({
								flexWrap : 'nowrap',
								[theme.breakpoints.down('sm')]: { flexWrap: 'wrap' }
							})
						}
						color={
							darkBackground
								? (theme) => theme.palette.primary.main
								: (theme) => theme.palette.secondary.main
						}
					>
						<Box
							display={'flex'}
							alignItems='center'
							
						>
							<EmailIcon
								sx={{ marginRight: 1 }}
							/>

							<Typography
								variant='body1'
								align='center'
								marginRight={4}
							>
								{CONTACTS.email}
							</Typography>
						</Box>

						<Box
							display={'flex'}
							alignItems='center'
						>
							<InstagramIcon
								sx={{ marginRight: 1 }}
							/>
							<Typography
								variant='body1'
								align='center'
							>
								{CONTACTS.instagram}
							</Typography>
						</Box>
					</Box>
				</Box>
				</WithFadeEffectOnAppearChildren>
		</Box>
	);
};
