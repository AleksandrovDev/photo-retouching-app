import React from 'react';
import { CSSTransition } from 'react-transition-group';

export const WithFadeEffectOnAppear = (WrappedComponent) => {
	return (props) => (
		<CSSTransition
			appear={true}
			in={true}
			timeout={2000}
			classNames='fade'
		>
			<WrappedComponent {...props}/>
		</CSSTransition>
	);
};

export const WithFadeEffectOnAppearChildren = (props) => {
	return (
		<CSSTransition
			appear={true}
			in={true}
			timeout={2000}
			classNames='fade'
		>
			{props.children}
		</CSSTransition>
	);
};
