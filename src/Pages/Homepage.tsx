import React from 'react';
import { Footer } from '../components/shared/Footer';
import { AboutMeSection, MainImageSection, PortfolioSection, TopMenuSection } from '../components/homepage';

export function Homepage() {
	return (
		<>
			<TopMenuSection position={'absolute'}/>
			<MainImageSection />
			<AboutMeSection />
			<PortfolioSection />
			<Footer />
		</>
	);
}

export default Homepage;
