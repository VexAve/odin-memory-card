import { useRef, useState } from "react";
import "../styles/App.css";
import Cards from "./Cards";
import ScoreLabel from "./ScoreLabel";
import NumberInput from "./NumberInput";

function App() {
  const [numCards, setNumCards] = useState(8);
  const [bestScore, setBestScore] = useState(0);
  const [currentScore, setCurrentScore] = useState(0);
  const clickedIds = useRef(new Set());

  function handleClick(id) {
    if (clickedIds.current.has(id)) {
      clickedIds.current.clear();
      setCurrentScore(0);
    } else {
      clickedIds.current.add(id);

      const nextScore = clickedIds.current.size;
      setBestScore((score) => Math.max(score, nextScore));
      setCurrentScore(nextScore);
    }
  }

  function handleChange(e) {
    setNumCards(Math.max(1, Math.min(50, e.target.value)));
    clickedIds.current.clear();
    setBestScore(0);
    setCurrentScore(0);
  }

  return (
    <>
      <h1>Memory Card Game</h1>
      <p>
        Click as many different pokemons in a row! Clicking the same one resets
        your score.
      </p>
      <div id="above-cards">
        <NumberInput value={numCards} onChange={handleChange} />
        <ScoreLabel bestScore={bestScore} currentScore={currentScore} />
      </div>
      <Cards key={numCards} numCards={numCards} onClick={handleClick} />
    </>
  );
}

export default App;
