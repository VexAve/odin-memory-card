import { useRef, useState } from 'react';
import '../styles/App.css'
import Cards from './Cards'
import ScoreLabel from './ScoreLabel'

function App() {
  const [bestScore, setBestScore] = useState(0);
  const [currentScore, setCurrentScore] = useState(0);
  const clickedIds = useRef(new Set());

  function handleClick(id) {
    if (clickedIds.current.has(id)) {
      clickedIds.current.clear();
      setCurrentScore(0);
    } else {
      clickedIds.current.add(id);
      console.log("hj");

      const nextScore = clickedIds.current.size;
      setBestScore(score => Math.max(score, nextScore));
      setCurrentScore(nextScore);
    }
  }

  return <>
    <ScoreLabel bestScore={bestScore} currentScore={currentScore} />
    <Cards numCards={8} onClick={handleClick} />
  </>
}

export default App
