import React from 'react';
import { MainImageSection, HomePageTopSection } from '.';
import { Stack } from '@mui/material';
import { Footer } from '../shared/footer';

export function Homepage() {
	console.debug('rendering homepage');
	// TODO: Add button to homepage to quickly go to portfolio without clicking on menu
	return (
		<Stack height={'100vh'}>
			<HomePageTopSection />
			<MainImageSection />
			<Footer darkBackground isSticky={false}/>
		</Stack>
	);
}

export default Homepage;
