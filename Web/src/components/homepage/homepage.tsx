import React from 'react';
import { MainImageSection, TopMenuSection } from '.';
import { Stack } from '@mui/material';
import { Footer } from './footer';

export function Homepage() {
	console.log('rendering homepage');
	return (
		<Stack height={'100vh'}>
			<TopMenuSection />
			<MainImageSection />
			<Footer darkBackground isSticky={false}/>
		</Stack>
	);
}

export default Homepage;
