import { Stack } from '@mui/material';
import React from 'react';
import { ViewPortSlideShow } from '../shared/viewport-slideshow';

import { LoginForm } from './login-form';

export const LoginPage = () => {
	return (
		<Stack height={'100vh'}>
			<ViewPortSlideShow>
				<LoginForm />
			</ViewPortSlideShow>
		</Stack>
	);
};
