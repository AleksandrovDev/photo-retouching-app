import React from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { LoginPage } from '../login-page/login-page';

export const ProtectedRoute = ({ children }) => {
	const [user, setUser] = useLocalStorage('userName', null);
	if (!user) {
		console.log(user);
		console.log('Not authenticated');
		return <LoginPage setUser={setUser} />;
	} else {
		console.log(user)
		return children;
	}
};
