import { Box, Container, Stack, Typography } from '@mui/material';
import React, { Fragment } from 'react';
import { Footer } from '../shared/footer';
import { TopSection } from '../shared/top-section';
import photo from '../../media/images/aleksandrova-retouch-about.webp';
import { WithFadeEffectOnAppearChildren } from '../shared/HOCs/with-fade-effect-on-appear';
import { ABOUT_ME_TEXT_PARTS } from '../../constants';

// Add typing text animation
// TODO: Show image after loading

export const AboutPage = () => {
	// const textRef = React.useRef(null);

	// React.useEffect(() => {
	//   let counter = 0;
	//   const intervalId = setInterval(() => {
	//     textRef.current.innerHTML += ABOUT_ME_TEXT_PARTS[counter];
	//     counter++;
	//     if (counter > ABOUT_ME_TEXT_PARTS.length - 1) {
	//       clearInterval(intervalId);
	//     }
	//   }, 200);
	// }, []);

	// React.useEffect(() => {
	//   let counter = 0;
	//   const intervalId = setInterval(() => {
	//     textRef.current.innerHTML += text.slice(counter, counter + 2);
	//     counter += 2;
	//     if (counter > text.length - 1) {
	//       clearInterval(intervalId);
	//     }
	//   }, 10);
	// });

	return (
		<>
			<Box>
				<TopSection currentPage='About' />
			</Box>
			<WithFadeEffectOnAppearChildren>
				<Container>
					<Typography variant='h1'>About Me</Typography>
					<Stack
						direction={{ xs: 'column', md: 'row' }}
						color={'secondary.main'}
						justifyContent={'space-between'}
						alignItems={{ md: 'flex-start', xs: 'center' }}
						width={{ xs: '100%', md: '100%' }}
						height={'80%'}
						minHeight={'80vh'}
						display='flex'
						textAlign={'center'}
					>
						<Box
							width={{ xs: '100%', md: '50%' }}
							height={'10%'}
							paddingTop={{ xs: '0', md: '20%' }}
						>
							<img
								alt='aboutMe'
								src={photo}
								style={{
									width: '50%',
									height: '100%',
									objectFit: 'fill',
									objectPosition: 'top',
									overflow: 'hidden',
									boxShadow: '3px 3px 10px grey',
								}}
							></img>
						</Box>
						<Box
							width={{ xs: '90%', md: '80%' }}
							margin={{ md: '5% 5%', xs: '5% 0%' }}
							textAlign={{ md: 'left', xs: 'center' }}
							style={{
								overflowWrap: 'break-word',
								hyphens: 'auto',
							}}
						>
							{ABOUT_ME_TEXT_PARTS.map((paragraph, index) => (
								<Fragment key={index}>
									<Typography
										variant='body1'
										fontSize={'1rem'}
										// align={{md: 'left', xs: 'center'}}
									>
										{paragraph}
									</Typography>
									<br />
								</Fragment>
							))}
						</Box>
					</Stack>
				</Container>
			</WithFadeEffectOnAppearChildren>
			<Footer darkBackground={false} />
		</>
	);
};
