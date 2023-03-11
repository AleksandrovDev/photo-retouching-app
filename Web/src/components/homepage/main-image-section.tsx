import React from 'react';
import { HomepageButtons } from './homepage-buttons';
import { ViewPortSlideShow } from '../shared/viewport-slideshow';

export function MainImageSection() {
	// TODO: Add logger for whoole app, to disable logs in PROD
	console.debug('rendering main image section');
	return (
		<ViewPortSlideShow>
			<HomepageButtons />
		</ViewPortSlideShow>
	);
}
