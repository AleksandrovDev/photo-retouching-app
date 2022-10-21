import photo from './photo_5393411904032062753_y.jpg';

import './App.css';
import { Game } from './components/tictactoe/Game';
import { HomePageTopPart } from './components/HomePageTopPart';

function App() {
  return (
    <div className="App">
      <HomePageTopPart/>
      <header className="App-header">
        <img src={photo} className="App-logo" alt="logo" />
        <p>
          Kate Site!
        </p>
        <Game/>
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
