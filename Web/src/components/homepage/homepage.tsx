import React from 'react';
import { MainImageSection, HomePageTopSection } from '.';
import { Stack } from '@mui/material';
import { Footer } from '../shared/footer';

export function Homepage() {
	console.debug('rendering homepage');
	// TODO: Fix behavior for arrows make changing smoothly
	return (
		<Stack height={'100vh'}>
			<HomePageTopSection />
			<MainImageSection />
			<Footer darkBackground isSticky={false}/>
		</Stack>
	);
}

export default Homepage;
