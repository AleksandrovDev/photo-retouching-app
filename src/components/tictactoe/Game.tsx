import React from 'react';
import { Board } from './Board';
import { ToggleButton, ToggleButtonGroup } from '@mui/material';
import SouthIcon from '@mui/icons-material/South';
import NorthIcon from '@mui/icons-material/North';
export interface GameProps {
	history: Move[];
	currentSymbol: 'X' | 'O' | null;
	currentStep: number;
	isSortingAsc: boolean;
}

export interface Move {
	squares: string[] | null[];
	squareIndex: number | null;
	stepNumber: number;
}

export class Game extends React.Component<any, GameProps> {
	constructor(props: GameProps) {
		super(props);
		this.state = {
			history: [
				{
					squares: Array(9).fill(null),
					squareIndex: null,
					stepNumber: 0,
				},
			],
			currentSymbol: 'X',
			currentStep: 0,
			isSortingAsc: false,
		};
	}

	handleClick(i: number) {
		let history: Move[];
		let current: Move;
		if (this.state.isSortingAsc) {
			history = this.state.history.slice(this.state.history.length - this.state.currentStep - 1);
			current = history.find((el) => el.stepNumber === this.state.currentStep);
		} else {
			history = this.state.history.slice(0, this.state.currentStep + 1);
			current = history[history.length - 1];
		}

		const squares = current.squares.slice();

		if (calculateWinner(squares) || squares[i]) {
			return;
		}

		squares[i] = this.state.currentSymbol;

		this.setState({
			history: this.state.isSortingAsc
				? [
						{
							squares: squares,
							squareIndex: i,
							stepNumber: history.length,
						},
				  ].concat(history)
				: history.concat([
						{
							squares: squares,
							squareIndex: i,
							stepNumber: history.length,
						},
				  ]),
			currentStep: history.length,
			currentSymbol: this.state.currentSymbol === 'X' ? 'O' : 'X',
		});
	}

	handleToggleButtonClick() {
		const resortedArray = changeArraySorting(this.state.history, !this.state.isSortingAsc);
		this.setState({ isSortingAsc: !this.state.isSortingAsc, history: resortedArray });
	}

	jumpTo(step: number) {
		this.setState({
			currentStep: step,
			currentSymbol: step % 2 === 0 ? 'X' : 'O',
		});
	}

  highlightSquares(winnerSquares: number[]) {

  }

	render() {
		const history = this.state.history;
		const current = history.find((step) => step.stepNumber === this.state.currentStep);
		const winnerSquares = calculateWinner(current.squares);
		let status: string;

		const moves = history.map(({ stepNumber, squareIndex }, move) => {
			const [row, column] = getCoordinatesByIndex(squareIndex);
			const desc = stepNumber
				? `Go to move #${stepNumber} ${stepNumber % 2 === 0 ? 'O' : 'X'} at ${row}, ${column}`
				: 'Go to game start';

			return (
				<li key={stepNumber}>
					<button
						onClick={() => this.jumpTo(stepNumber)}
						style={{ fontWeight: this.state.currentStep === stepNumber ? 'bold' : 'normal' }}
					>
						{desc}
					</button>
				</li>
			);
		});

		if (winnerSquares) {
      const winner = current.squares[winnerSquares[0]];
			status = `Winner: ${winner}`;
      this.highlightSquares(winnerSquares);
		} else if (isDraw(current.squares)) {
      status = `Draw!`;
    }
    else {
			status = `Next player: ${this.state.currentSymbol}`;
		}

		return (
			<div className='game'>
				<div>{status}</div>
				<hr />
				<div
					className='game-board'
					style={{ margin: 'auto', display: 'flex' }}
				>
					<Board
						squares={current.squares}
            winnerSquares={winnerSquares}
						onClick={(i: number) => this.handleClick(i)}
					/>
				</div>
				<hr></hr>
				<ToggleButtonGroup size='small'>
					<ToggleButton
						value={'Sorting'}
						selected={true}
						onClick={() => this.handleToggleButtonClick()}
						style={{ color: 'white', backgroundColor: this.state.isSortingAsc ? 'orange' : 'grey' }}
					>
						{this.state.isSortingAsc ? <NorthIcon /> : <SouthIcon />}
						{this.state.isSortingAsc ? 'ASC' : 'DESC'}
					</ToggleButton>
				</ToggleButtonGroup>
				<ol>{moves}</ol>
			</div>
		);
	}
}

function calculateWinner(squares: string[]) {
	const lines = [
		[0, 1, 2],
		[3, 4, 5],
		[6, 7, 8],
		[0, 3, 6],
		[1, 4, 7],
		[2, 5, 8],
		[0, 4, 8],
		[2, 4, 6],
	];

	for (let i = 0; i < lines.length; i++) {
		const [a, b, c] = lines[i];
		if (squares[a] && squares[a] === squares[b] && squares[b] === squares[c]) {
			return [a, b, c];
		}
	}
	return null;
}

function isDraw(squares: string[]) {
  return squares.every((s) => s !== null);
}

function getCoordinatesByIndex(index: number) {
	const row = Math.floor(index / 3) + 1;
	const column = (index % 3) + 1;
	return [row, column];
}

function changeArraySorting(array, sortAsc) {
	return array.sort((a, b) => {
		if (sortAsc) {
			return a.stepNumber > b.stepNumber ? -1 : 1;
		}
		return a.stepNumber < b.stepNumber ? -1 : 1;
	});
}
