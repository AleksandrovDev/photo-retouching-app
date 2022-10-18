import React from 'react';

interface SquareProps {
	value: string;
	onClick(): void;
  isWinnerSquare: boolean;
}

export function Square(props: SquareProps) {
	return (
		<div
			className='square'
			onClick={() => props.onClick()}
			style={{ color: props.isWinnerSquare ? 'white' : 'red', width: '100%', height: '100%' }}
		>
			{props.value}
		</div>
	);
}
