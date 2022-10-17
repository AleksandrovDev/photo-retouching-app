import React from "react";
import { Square } from "../tictactoe/Square";
import "./TicTacToe.css";

export class Board extends React.Component<any, { squares, currentSymbol }> {
  renderSquare(i: number) {
    return <Square
      value={this.props.squares[i]}
      onClick={()=> this.props.onClick(i)}
    />;
  }

  render() {
    return (
      <div style={{margin: 'auto', display: "block"}}>
        <div style={{ display: "flex"}}>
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
