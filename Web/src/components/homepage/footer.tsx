import { Box, Button, Typography, useMediaQuery, useTheme } from '@mui/material';
import React from 'react';
import InstagramIcon from '@mui/icons-material/Instagram';
import EmailIcon from '@mui/icons-material/Email';
import { CSSTransition } from 'react-transition-group';
import './footer.css';
import { CONTACTS } from '../../constants';

export const Footer = ({ darkBackground, isSticky = true }) => {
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
			<CSSTransition
				appear={true}
				in={true}
				timeout={2000}
				classNames='my-node'
			>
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
								fontSize='inherit'
								sx={{ marginRight: 1 }}
							/>

							<Typography
								variant='body1'
								align='center'
								marginRight={4}
								fontSize={'1em'}
							>
								{CONTACTS.email}
							</Typography>
						</Box>

						<Box
							display={'flex'}
							alignItems='center'
						>
							<InstagramIcon
								fontSize='inherit'
								sx={{ marginRight: 1 }}
							/>
							<Typography
								variant='body1'
								fontSize={'1em'}
								align='center'
							>
								{CONTACTS.instagram}
							</Typography>
						</Box>
					</Box>
				</Box>
			</CSSTransition>
		</Box>
	);
};
