import React from 'react';
import { Square } from '../tictactoe/Square';
import './TicTacToe.css';

export interface BoardProps {
	onClick(i: number): void;
	squares: string[];
  winnerSquares: number[];
}

export function Board(props: BoardProps) {
	function renderSquare(i: number) {
		return (
			<Square
				value={props.squares[i]}
				onClick={props.onClick.bind(this, i)}
        isWinnerSquare={props.winnerSquares ? props.winnerSquares.includes(i) : null}
			/>
		);
	}

	function drawBoard() {
		const board = [];
		for (let row = 0; row < 3; row++) {
			const rowList = [];
			for (let square = row * 3; square < 3 * row + 3; square++) {
				rowList.push(
					<div
						className='TicTacToe-div-cell'
						key={square}
					>
						{renderSquare(square)}
					</div>
				);
			}
			board.push(
				<div
					key={row}
					style={{ display: 'flex' }}
				>
					{rowList}
				</div>
			);
		}
		return board;
	}

	return <div style={{ margin: 'auto', display: 'block' }}>{drawBoard()}</div>;
}
