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
    return (
      <div>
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
