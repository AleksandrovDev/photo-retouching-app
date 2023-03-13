import React from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { LoginPage } from '../login-page/login-page';

export const ProtectedRoute = ({ children }) => {
	const [user, setUser] = useLocalStorage('userName', null);
	// TODO: check token by sending request before
	if (!user) {
		// console.debug(user);
		console.debug('Not authenticated');
		return <LoginPage setUser={setUser} />;
	} else {
		// console.debug(user)
		return children;
	}
};
