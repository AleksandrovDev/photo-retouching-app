import React from 'react';
import { MainImageSection, TopMenuSection } from '.';
import { Stack } from '@mui/material';

export function Homepage() {
	return (
		<Stack>
			<TopMenuSection />
			<MainImageSection />
		</Stack>
	);
}

export default Homepage;
