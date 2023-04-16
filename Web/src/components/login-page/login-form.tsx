import { Stack, TextField, Button, Typography } from '@mui/material';
import { useFormik } from 'formik';
import React from 'react';
import PersonIcon from '@mui/icons-material/Person';
import KeyIcon from '@mui/icons-material/Key';
import axios from 'axios';
import { API_URL } from '../../constants';
import { useLocalStorage } from '../../hooks/useLocalStorage';

// TODO: create component for input text field
// TODO: encrypt password before sending
// TODO: add user creation in admin panel

// TODO: move storage for token into cookies with httpOnly
// TODO: implemented token refreshing

export const LoginForm = ({setUser}) => {
	const [token, setToken] = useLocalStorage('token', null);

	const formik = useFormik({
		initialValues: { userName: '', password: '' },
		onSubmit: async (values, { setSubmitting }) => {
      // send data
      const res = await axios.post(`${API_URL}/auth/login`, values);
			const {login: returnedLogin, token} = res.data;

			if (returnedLogin && token) {
				setToken(token);
				setUser(returnedLogin);
			}

      setTimeout(() => setSubmitting(false), 1000);
		},
	});

	return (
		<form onSubmit={formik.handleSubmit}>
			<Stack direction={'column'}>
				<TextField
					label='Username'
					variant='outlined'
					name='userName'
					margin='dense'
					InputLabelProps={{ sx: { color: 'primary.main' } }}
					InputProps={{
						startAdornment: <PersonIcon sx={{ marginRight: '5px' }} />,
						sx: { color: 'white' },
					}}
					sx={{ fieldset: { borderColor: 'primary.main' } }}
					value={formik.values.userName}
					onChange={formik.handleChange}
					id={'username'}
				></TextField>
				<TextField
					label='Password'
					id='password'
					variant='outlined'
					name='password'
					margin='dense'
					value={formik.values.password}
					onChange={formik.handleChange}
					InputLabelProps={{ sx: { color: 'primary.main' } }}
					InputProps={{
						startAdornment: <KeyIcon sx={{ marginRight: '5px' }} />,
						sx: { color: 'primary.main' },
					}}
					sx={{ fieldset: { borderColor: 'primary.main' } }}
				></TextField>
				<Button
          disabled={formik.isSubmitting}
					type='submit'
					variant='contained'
					sx={{ padding: '6px 1px', lineHeight: '1', marginTop: '10px' }}
				>
					<Typography color={'secondary.main'}>Login</Typography>
				</Button>
			</Stack>
		</form>
	);
};
