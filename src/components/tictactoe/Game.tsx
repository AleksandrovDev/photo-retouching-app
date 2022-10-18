import React from 'react';
import { Board } from './Board';

export interface GameProps {
  history: any,
  currentSymbol: 'X' | 'O' | null,
  stepNumber: number,
  squareIndex: number,
}

export class Game extends React.Component<any, GameProps> {
  constructor(props) {
    super(props);
    this.state = {
      history: [
        {
          squares: Array(9).fill(null),
        }
      ],
      currentSymbol: 'X',
      stepNumber: 0,
      squareIndex: null,
    }
  }

  handleClick(i: number) {
    const history = this.state.history.slice(0, this.state.stepNumber + 1);
    const current = history[history.length - 1];
    const squares = current.squares.slice();

    if (calculateWinner(squares) || squares[i]) {
      return;
    }

    squares[i] = this.state.currentSymbol;

    this.setState({
      history: history.concat([{
        squares: squares,
        squareIndex: i,
      }]),
      stepNumber: history.length,
      currentSymbol: this.state.currentSymbol === 'X' ? 'O' : 'X',
    });
  }

  jumpTo(step: number) {
    this.setState({
      stepNumber: step,
      currentSymbol: (step % 2) === 0 ? 'X' : 'O',
    })
  }

  render() {
    const history = this.state.history;
    const current = history[this.state.stepNumber];
    const winner = calculateWinner(current.squares);
    let status: string;

    const moves = history.map((step, move) => {
      const [row, column] = getCoordinatesByIndex(step.squareIndex);
      const desc = move ?
        `Go to move #${move} ${move % 2 === 0 ? 'O' : 'X'} at ${row}, ${column}` :
        'Go to game start';
      
      return (
        <li key={move}>
          <button onClick={() => this.jumpTo(move)} style={{fontWeight: this.state.stepNumber === move ? 'bold' : 'normal'}}>{desc}</button>
        </li>
      )
    })

    if (winner) {
      status = `Winner: ${winner}`;
    } else {
      status = `Next player: ${this.state.currentSymbol}`;
    }


    return (
      <div className="game">
        <div>{status}</div>
        <hr/>
        <div className='game-board' style={{margin: 'auto', display: 'flex'}}>
          <Board
            squares={current.squares}
            onClick={(i: number) => this.handleClick(i)}
          />
        </div>
        <ol>{moves}</ol>
      </div>
    )
  }
}

function calculateWinner(squares) {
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
      return squares[a]
    }
  }
  return null;
}

function getCoordinatesByIndex(index: number) {
  const row = Math.floor(index / 3) + 1;
  const column = index % 3 + 1;
  return [row, column];
}