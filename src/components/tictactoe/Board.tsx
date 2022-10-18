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

  drawBoard() {
    const board = [];
    for (let row = 0; row < 3; row++) {
      const rowList = [];
      for (let square = row * 3; square < 3 * row + 3; square++) {
        rowList.push(<div className="TicTacToe-div-cell">{this.renderSquare(square)}</div>)
      }
      board.push(<div style={{ display: "flex" }}>{rowList}</div>);
      }
    return board;
  }

  render() {
    return (
      <div style={{margin: 'auto', display: "block"}}>
        {this.drawBoard()}
      </div>
    );
  }
}
