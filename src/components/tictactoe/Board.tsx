import React from "react";
import { Square } from "../tictactoe/Square";
import "./TicTacToe.css";

export function Board (props) {
  function renderSquare(i: number) {
    return <Square
      value={props.squares[i]}
      onClick={()=> props.onClick(i)}
    />;
  }

  function drawBoard() {
    const board = [];
    for (let row = 0; row < 3; row++) {
      const rowList = [];
      for (let square = row * 3; square < 3 * row + 3; square++) {
        rowList.push(<div className="TicTacToe-div-cell">{renderSquare(square)}</div>)
      }
      board.push(<div style={{ display: "flex" }}>{rowList}</div>);
      }
    return board;
  }

  return (
      <div style={{margin: 'auto', display: "block"}}>
        {drawBoard()}
      </div>
    );
  }
