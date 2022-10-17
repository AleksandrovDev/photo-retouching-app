import React from "react";
import { Square } from "../tictactoe/Square";
import "./TicTacToe.css";

export class Board extends React.Component<any, { squares, currentSymbol }> {
  constructor(props) {
    super(props);
    this.state = {
      squares: Array(9).fill(null),
      currentSymbol: 'X',
    };
  }

  handleClick(i: number) {
    const squares = this.state.squares.slice();
    if (calculateWinner(squares) || squares[i]) {
      return;
    }
    squares[i] = this.state.currentSymbol;
    this.setState({ 
      squares: squares,
      currentSymbol: this.state.currentSymbol === 'X' ? 'O' : 'X',
    });
  }

  renderSquare(i: number) {
    return <Square value={this.state.squares[i]} onClick={()=> this.handleClick(i)} />;
  }

  render() {
    const winner = calculateWinner(this.state.squares);
    let status;
    if (winner) {
      status = `Winner: ${winner}`;
    } else {
      status = `Next player: ${this.state.currentSymbol}`;
    }
    

    return (
      <div>
        <div className="status">{status}</div>
        <p></p>
        <div style={{ display: "flex" }}>
          <div className="TicTacToe-div-cell">{this.renderSquare(0)}</div>
          <div className="TicTacToe-div-cell">{this.renderSquare(1)}</div>
          <div className="TicTacToe-div-cell">{this.renderSquare(2)}</div>
        </div>
        <div style={{ display: "flex" }}>
          <div className="TicTacToe-div-cell">{this.renderSquare(3)}</div>
          <div className="TicTacToe-div-cell">{this.renderSquare(4)}</div>
          <div className="TicTacToe-div-cell">{this.renderSquare(5)}</div>
        </div>
        <div style={{ display: "flex" }}>
          <div className="TicTacToe-div-cell">{this.renderSquare(6)}</div>
          <div className="TicTacToe-div-cell">{this.renderSquare(7)}</div>
          <div className="TicTacToe-div-cell">{this.renderSquare(8)}</div>
        </div>
      </div>
    );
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
