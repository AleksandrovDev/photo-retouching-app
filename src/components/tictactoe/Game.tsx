import React from 'react';
import { Board } from './Board';

export class Game extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      history: [
        {
          squares: Array(9).fill(null),
          currentSymbol: 'X',
        }
      ]
    }
  }

  render() {
    return (
      <div className="game">
        <div className='game-board'>
          <Board/>
        </div>
        <div>{/* status */}</div>
      </div>
    )
  }
}