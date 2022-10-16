import photo from './photo_5393411904032062753_y.jpg';

import './App.css';
import { Board } from './components/tictactoe/Board.tsx';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={photo} className="App-logo" alt="logo" />
        <p>
          Kate Site!
        </p>
        <Board></Board>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
