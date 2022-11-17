import React from 'react';
import { Footer } from '../components/shared/Footer';
import { AboutMeSection, MainImageSection, PortfolioSection, TopMenuSection } from '../components/homepage';
import { Stack } from '@mui/material';

export function Homepage() {
	return (
		<Stack>
			<TopMenuSection />
			<MainImageSection />
			<AboutMeSection />
			<PortfolioSection />
			<Footer />
		</Stack>
	);
}

export default Homepage;
