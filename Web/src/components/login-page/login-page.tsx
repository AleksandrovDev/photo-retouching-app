import { Stack } from '@mui/material';
import React from 'react';
import { ViewPortSlideShow } from '../shared/viewport-slideshow';

import { LoginForm } from './login-form';

// TODO: hide password while typing

export const LoginPage = (props) => {
	return (
		<Stack height={'100vh'}>
			<ViewPortSlideShow>
				<LoginForm {...props}/>
			</ViewPortSlideShow>
		</Stack>
	);
};
