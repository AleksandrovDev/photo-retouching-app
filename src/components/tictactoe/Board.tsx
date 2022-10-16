import React from 'react';
import { Square } from '../tictactoe/Square';
import './TicTacToe.css';

export class Board extends React.Component<any> {
  squareValues = [1]
  renderSquare(i) {
    return <Square value={i}/>
  }

  render() {
    return (
      <div>
      <div style={{display: "flex"}}>
          <div className="TicTacToe-div-cell">{this.renderSquare(1)}</div>
          <div className="TicTacToe-div-cell">{this.renderSquare(1)}</div>
          <div className="TicTacToe-div-cell">{this.renderSquare(1)}</div>
      </div>
      <div style={{display: "flex"}}>
          <div className="TicTacToe-div-cell">{this.renderSquare(1)}</div>
          <div className="TicTacToe-div-cell">{this.renderSquare(1)}</div>
          <div className="TicTacToe-div-cell">{this.renderSquare(1)}</div>
      </div>
      <div style={{display: "flex"}}>
          <div className="TicTacToe-div-cell">{this.renderSquare(1)}</div>
          <div className="TicTacToe-div-cell">{this.renderSquare(1)}</div>
          <div className="TicTacToe-div-cell">{this.renderSquare(1)}</div>
      </div>
  </div>
    )
  }
}