import React from 'react';
import { ImageSlider } from '../components/portfolio-page/ImageSlider';
import { ViewPortContainer } from '../components/ViewPortContainer';

export function PortfolioPage() {
	return (
		<ViewPortContainer>
			<ImageSlider />
		</ViewPortContainer>
	);
}
