import { ThemeProvider } from '@emotion/react';
import React from 'react';
import { Footer } from '../components/shared/Footer';
import { AboutMeSection, MainImageSection, PortfolioSection, TopMenuSection } from '../components/homepage';
import theme from '../theme/theme';

export function Homepage() {
	return (
		<ThemeProvider theme={theme}>
			<TopMenuSection position={'absolute'}/>
			<MainImageSection />
			<AboutMeSection />
			<PortfolioSection />
			<Footer />
		</ThemeProvider>
	);
}

export default Homepage;
