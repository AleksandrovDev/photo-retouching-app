import React from 'react';
import { Footer } from '../shared/footer';
import { AboutMeSection, MainImageSection, PortfolioSection, TopMenuSection } from '.';
import { Stack } from '@mui/material';

export function Homepage() {
	return (
		<Stack>
			<TopMenuSection />
			<MainImageSection />
			{/* <AboutMeSection />
			<PortfolioSection />
			<Footer /> */}
		</Stack>
	);
}

export default Homepage;
