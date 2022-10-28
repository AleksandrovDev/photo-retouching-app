import { ThemeProvider } from '@emotion/react';
import React from 'react';
import { Footer } from '../components/shared/Footer';
import { AboutMeSection } from '../components/homepage/AboutMeSection';
import { PortfolioSection } from '../components/homepage/PortfolioSection';
import { MainImageSection } from '../components/homepage/MainImageSection';
import TopMenu from '../components/homepage/TopMenuSection';
import theme from '../theme/theme';

export function Homepage() {
	return (
		<ThemeProvider theme={theme}>
			<TopMenu />
			<MainImageSection />
			<AboutMeSection />
			<PortfolioSection />
			<Footer />
		</ThemeProvider>
	);
}

export default Homepage;
