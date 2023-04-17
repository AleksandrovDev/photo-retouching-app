import { Stack, TextField, Button, Typography } from '@mui/material';
import { useFormik } from 'formik';
import React, { FC, useContext } from 'react';
import PersonIcon from '@mui/icons-material/Person';
import KeyIcon from '@mui/icons-material/Key';
import { useLocalStorage } from '../../hooks/useLocalStorage';

import * as Yup from 'yup';
import { toast } from 'react-toastify';
import { $api } from '../../api/axios';
import { AuthResponse } from '../../models/AuthResponse';
import { UserContext } from '../../App';
import { observer } from 'mobx-react-lite';

// TODO: create component for input text field
// TODO: encrypt password before sending
// TODO: add user creation in admin panel

// TODO: move storage for token into cookies with httpOnly
// TODO: implement token refreshing

// TODO: Customize and simplier toastify to reuse it

const LoginSchema = Yup.object().shape({
  login: Yup.string().required('Required'),
  password: Yup.string().required('Required'),
});

export const LoginForm: FC<{ setUser: (login: string) => {} }> = observer(
  ({
    // TODO: Add FC for other components + props
    setUser,
  }) => {
    const [, setToken] = useLocalStorage<string>('accessToken', null);

    const { userUiStore } = useContext(UserContext);

    const formik = useFormik({
      initialValues: { login: '', password: '' },
      validationSchema: LoginSchema,
      onSubmit: async (values, { setSubmitting }) => {
        // send data
        try {
          const res = await $api.post<AuthResponse>(`/auth/login`, values);
          // TODO: Add generics for all responses
          console.log(res);
          const { accessToken, login: returnedLogin } = res.data;

          if (accessToken && returnedLogin) {
            setToken(accessToken);
            setUser(returnedLogin);
          }

          userUiStore.setAuth(true);
          userUiStore.setUser(returnedLogin);

          toast.success('Successfully logged in!');

          setTimeout(() => setSubmitting(false), 1000);
        } catch (err) {
          // TODO: do something
        }
      },
    });

    return (
      <form onSubmit={formik.handleSubmit}>
        <Stack direction={'column'}>
          <TextField
            helperText={formik.touched.login ? formik.errors.login : ''}
            label='Login'
            variant='outlined'
            name='login'
            margin='dense'
            InputLabelProps={{ sx: { color: 'primary.main' } }}
            InputProps={{
              startAdornment: <PersonIcon sx={{ marginRight: '5px' }} />,
              sx: { color: 'white' },
            }}
            sx={{ fieldset: { borderColor: 'primary.main' } }}
            value={formik.values.login}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            id={'login'}
            error={formik.touched.login && !!formik.errors.login}
          ></TextField>
          <TextField
            label='Password'
            type='password'
            id='password'
            variant='outlined'
            name='password'
            margin='dense'
            value={formik.values.password}
            onChange={formik.handleChange}
            error={formik.touched.password && !!formik.errors.password}
            helperText={formik.touched.password ? formik.errors.password : ''}
            InputLabelProps={{ sx: { color: 'primary.main' } }}
            InputProps={{
              startAdornment: <KeyIcon sx={{ marginRight: '5px' }} />,
              sx: { color: 'primary.main' },
            }}
            sx={{ fieldset: { borderColor: 'primary.main' } }}
          ></TextField>
          <Button
            disabled={
              formik.isSubmitting ||
              !!formik.errors.password ||
              !!formik.errors.login
            }
            type='submit'
            variant='contained'
            sx={{ padding: '6px 1px', lineHeight: '1', marginTop: '10px' }}
          >
            <Typography color={'secondary.main'}>Login</Typography>
          </Button>
        </Stack>
      </form>
    );
  },
);

// export default observer(LoginForm);
